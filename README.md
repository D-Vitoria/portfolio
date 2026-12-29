# Portfólio de Diana Vitória de Araújo

Site em português e inglês: https://d-vitoria.github.io/portfolio/

Feito com Next.js e publicado no GitHub Pages a cada envio para `main`.

## Rodar no computador

```bash
npm install
npm run dev
```

## Onde mexer

- `lib/content.ts`: textos das páginas, em português e inglês.
- `lib/projects.ts`: projetos. As imagens ficam em `public/assets/projetos/`.
- `scripts/generate-og.mjs`: cartões de compartilhamento. Rode de novo se mudar títulos ou capas.
- `scripts/crop-portrait.mjs`: recorta o retrato do Sobre mim a partir de `originais/retrato.png`.
