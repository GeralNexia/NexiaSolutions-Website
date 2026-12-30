/**
 * Endereços do site. Sem dependências do browser: também é usado pelo vite.config.ts
 * para gerar um ficheiro HTML por endereço e o sitemap.
 */

/** Páginas próprias. */
export const PAGES = {
  websites: "/websites",
  calculadora: "/calculadora",
  processo: "/como-trabalhamos",
  contacto: "/contacto",
} as const;

/** Secções da página inicial: id no HTML -> endereço (ex.: /servicos). */
export const SECTIONS = {
  problemas: "problemas",
  servicos: "servicos",
  "antes-depois": "antes-e-depois",
  setores: "setores",
  casos: "casos-de-utilizacao",
} as const;

export type PageId = keyof typeof PAGES;
export type SectionId = keyof typeof SECTIONS;

/** Endereços que já não existem: continuam a abrir, no sítio que os substituiu. */
export const OLD_SLUGS: Record<string, SectionId | PageId | "faq"> = {
  "porque-nexia": "processo",
  resultados: "calculadora",
  faq: "faq",
};

export const LEGAL_PATHS = [
  "/politica-de-privacidade",
  "/termos-de-utilizacao",
  "/politica-de-cookies",
  "/livro-de-reclamacoes",
] as const;
