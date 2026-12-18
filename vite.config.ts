import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { personJsonLd, prerenderContent } from './seo/prerender'

/* Injeta o conteúdo do portfólio em HTML puro dentro de #root e os dados
   estruturados no <head>. Detalhes e motivo em seo/prerender.ts. */
function prerender(): Plugin {
  return {
    name: 'portfolio-prerender',
    transformIndexHtml(html) {
      return html
        .replace('<div id="root"></div>', `<div id="root">${prerenderContent()}</div>`)
        .replace('</head>', `<script type="application/ld+json">${personJsonLd()}</script>\n  </head>`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), prerender()],
})
