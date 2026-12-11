# Aurora Cerimonial — site modelo

Modelo de site para cerimonial e assessoria de eventos, com marca fictícia, em [Astro](https://astro.build):
zero JavaScript de framework, imagens convertidas para AVIF/WebP no build e fontes auto-hospedadas.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera dist/
SITE_URL=https://dominio-oficial npm run build   # URL absoluta para canonical/Open Graph
```

## Como adaptar para um cliente

| O quê | Arquivo |
|---|---|
| Nome, WhatsApp, cidade, modo prévia | `src/config/site.ts` |
| Logotipo em texto | `src/components/Wordmark.astro` |
| Cores, fontes, espaçamentos | `src/styles/tokens.css` |
| Textos dos serviços, diferenciais, depoimentos | `src/data/content.ts` |
| Fotos das seções | `src/data/photos.ts` + `src/assets/photos/` |
| Portfólio (fotos, legendas, categorias) | `src/data/portfolio.ts` |

As fotografias são demonstrativas (ver `CREDITOS.md`).
