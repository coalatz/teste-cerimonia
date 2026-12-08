# SG Eventos — site institucional

Site estático em [Astro](https://astro.build): zero JavaScript de framework, imagens convertidas
para AVIF/WebP no build, fontes auto-hospedadas (subset latino).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera dist/
SITE_URL=https://dominio-oficial npm run build   # URL absoluta para canonical/Open Graph
```

## Onde editar

| O quê | Arquivo |
|---|---|
| WhatsApp, Instagram, cidade, modo prévia | `src/config/site.ts` |
| Cores, fontes, espaçamentos | `src/styles/tokens.css` |
| Textos dos serviços, diferenciais, depoimentos | `src/data/content.ts` |
| Fotos das seções | `src/data/photos.ts` + `src/assets/photos/` |
| Portfólio (fotos, legendas, categorias) | `src/data/portfolio.ts` |

## Pendências antes de publicar

1. **WhatsApp oficial** — preencher `whatsapp` em `src/config/site.ts`. Enquanto vazio, os CTAs
   abrem a mensagem direta do Instagram (@sandragomeseventos).
2. **Fotografias reais** — substituir as imagens demonstrativas (ver `CREDITOS.md`).
3. **Logotipo e cores oficiais** — o wordmark e a paleta são provisórios (`Wordmark.astro`, `tokens.css`).
4. **Depoimentos reais** — adicionar em `testimonials` (`src/data/content.ts`).
5. **Localização** — preencher `location` se confirmada.
6. Definir `previewMode: false` para remover os avisos de conteúdo demonstrativo
   (com a lista de depoimentos vazia, a seção some).

Direção de arte e análise das referências: `DIRECAO-DE-ARTE.md`.
