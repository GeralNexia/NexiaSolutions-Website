import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import { pt } from "./src/i18n/pt";
import { LEGAL_PATHS, OLD_SLUGS, PAGES, SECTIONS, type PageId } from "./src/lib/site-map";
import { faqData, organizationData } from "./src/lib/structured-data";

const SITE = "https://www.nexiasolutions.pt";

const json = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
const attr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/** Escreve os dados estruturados da empresa (JSON-LD) no <head> do index.html. */
function jsonLd(): Plugin {
  return {
    name: "nexia-json-ld",
    transformIndexHtml() {
      return [
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: json(organizationData()),
          injectTo: "head",
        },
      ];
    },
  };
}

/** Substitui um texto do index.html e falha a build se ele não existir. */
function replaceOnce(html: string, pattern: RegExp, value: string) {
  if (!pattern.test(html)) throw new Error(`index.html: não encontrado ${pattern}`);
  return html.replace(pattern, (_, before: string, after: string) => before + value + after);
}

function withMeta(html: string, meta: { title: string; description?: string }) {
  html = replaceOnce(html, /(<title>)[^<]*(<\/title>)/, attr(meta.title));
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*(")/, attr(meta.title));
  if (!meta.description) return html;
  const description = attr(meta.description);
  html = replaceOnce(html, /(<meta name="description" content=")[^"]*(")/, description);
  return replaceOnce(html, /(<meta property="og:description" content=")[^"]*(")/, description);
}

/**
 * Gera um ficheiro HTML por endereço (ex.: dist/contacto.html), para que o GitHub Pages
 * os sirva com HTTP 200 e cada página tenha o seu título e descrição, e o sitemap.
 */
function staticPages(): Plugin {
  return {
    name: "nexia-static-pages",
    apply: "build",
    writeBundle({ dir = "dist" }) {
      const index = readFileSync(join(dir, "index.html"), "utf8");
      const write = (path: string, html: string) =>
        writeFileSync(join(dir, `${path.replace(/^\//, "")}.html`), html);

      const faqs: Partial<Record<PageId, { q: string; a: string }[]>> = {
        processo: pt.faq.items,
        websites: pt.websitesPage.faq,
      };
      for (const id of Object.keys(PAGES) as PageId[]) {
        let html = withMeta(index, pt.pages[id]);
        const faq = faqs[id];
        if (faq) {
          const script = `<script type="application/ld+json">${json(faqData(faq))}</script>`;
          html = html.replace("</head>", () => `${script}\n</head>`);
        }
        write(PAGES[id], html);
      }
      for (const path of LEGAL_PATHS) {
        write(path, withMeta(index, { title: `${pt.legal.pages[path]} | Nexia Solutions` }));
      }
      // Secções e endereços antigos: a mesma página inicial (o site trata do resto).
      for (const slug of [...Object.values(SECTIONS), ...Object.keys(OLD_SLUGS)]) {
        write(slug, index);
      }

      const today = new Date().toISOString().slice(0, 10);
      const entries = [
        ["/", "1.0"],
        ...Object.values(PAGES).map((p) => [p, "0.8"]),
        ...LEGAL_PATHS.map((p) => [p, "0.3"]),
      ];
      const urls = entries.map(
        ([path, priority]) =>
          `  <url><loc>${SITE}${path}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`,
      );
      writeFileSync(
        join(dir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
      );
    },
  };
}

export default defineConfig({
  base: "/", // Essencial para o domínio próprio www.nexiasolutions.pt
  plugins: [tailwindcss(), TanStackRouterVite(), react(), jsonLd(), staticPages()],
  resolve: {
    tsconfigPaths: true, // Suporte nativo recomendado pelo Vite
  },
  css: {
    transformer: "postcss",
  },
});
