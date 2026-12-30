# Nexia Solutions Website

Projeto independente (Vite + React + TanStack Router + Tailwind), publicado no
GitHub Pages em www.nexiasolutions.pt através de `.github/workflows/deploy.yml`
sempre que há push para `main`.

- Instalar: `npm install`
- Desenvolvimento: `npm run dev`
- Build: `npm run build`

Os textos do site estão em `src/i18n/` (pt, en, fr, es); qualquer texto novo tem
de ser adicionado nos 4 idiomas.

Os endereços (páginas, secções da página inicial e endereços antigos) estão em
`src/lib/site-map.ts`; o `vite.config.ts` gera a partir daí um HTML por endereço e
o sitemap. Uma página nova precisa também de uma rota em `src/routes/` e de título
e descrição em `pages`, nos ficheiros de `src/i18n/`.
