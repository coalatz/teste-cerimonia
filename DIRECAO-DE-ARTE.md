# SG Eventos — Direção de arte

## 1. Análise das referências

| # | Arquivo | Papel | O que extraímos |
|---|---------|-------|-----------------|
| 1 | `Downloads/Captura de tela 2026-12-08 153513.png` | **Principal** | Fotografia de cerimônia ao ar livre em tela cheia; header mínimo (nome em versalete pequeno no canto); título serifado centralizado com linha em itálico ("Imagine…") + linha em caixa-alta; subtítulo em sans espaçado; seta de rolagem em círculo fino. Paleta natural e suave: verde jardim, blush, marfim. |
| 2 | `Downloads/Captura de tela 2026-12-08 153537.png` | Complementar | Colagem editorial de fotos sobrepostas e deslocadas; painéis de fundo claro atrás do texto; faixa escura de contraste; chamada final com foto em largura total; links discretos. |
| 3 | `Downloads/Captura de tela 2026-12-08 153609.png` | Complementar | Fundo areia/greige; título fino em caixa-alta sobreposto às fotos; fotos em alturas e larguras diferentes (algumas em P&B); coluna estreita de texto; link sublinhado em caixa-alta ("Behind the brand"). |

## 2. Identidade da SG Eventos — o que foi verificado

Fonte: perfil público @sandragomeseventos (versão sem login, 08/12/2026).

- Nome exibido: "Sandra Gomes | Cerimonialista".
- Bio: organização de casamentos, assessoria de eventos, casamentos, 15 anos, destination wedding. Destaque "Elopement".
- **Não foi possível ver as imagens do perfil**, logotipo, cores ou tipografia da marca.

Portanto: **a paleta abaixo é provisória**, derivada das referências e da natureza do serviço,
centralizada em `src/styles/tokens.css` para substituição quando houver o manual/logo.

## 3. Sistema visual

**Conceito:** Luxury Wedding Editorial — o site como uma publicação; a fotografia é a matéria, a tipografia é a legenda.

### Paleta (provisória)
| Token | Cor | Uso |
|---|---|---|
| `--c-paper` | `#F6F2EC` marfim | fundo principal |
| `--c-sand` | `#ECE6DD` areia (ref. 3) | seções alternadas |
| `--c-ink` | `#262320` | texto, faixa escura (ref. 2) |
| `--c-ink-soft` | `#5C554D` | texto corrido |
| `--c-muted` | `#8E8478` | legendas, kickers |
| `--c-sage` | `#6D7562` verde jardim (ref. 1) | hover, detalhes |
| `--c-blush` | `#D9C0B1` | ornamentos, seleção |

### Tipografia
- **Cormorant Garamond** (400, 400 itálico, 500) — títulos; caixa-alta com tracking leve + linhas em itálico, como na ref. 1.
- **Jost** (variável) — textos auxiliares, navegação e kickers em caixa-alta espaçada (ref. 1 e 3).
- Fontes auto-hospedadas, apenas subset latino, com fallback métrico para evitar CLS.

### Composição
- Grid de 12 colunas, margens generosas, layouts assimétricos.
- Fotos sobrepostas/deslocadas (ref. 2 e 3); títulos que atravessam imagens (ref. 3).
- Sem cards, sem cantos arredondados, sem sombras; divisores em linha fina.
- Botões = texto em caixa-alta com sublinhado ou contorno fino.
- Movimento: fade + leve deslocamento na entrada; zoom lento no hover das fotos; `prefers-reduced-motion` respeitado.

### Mobile (390px)
- Hero em tela cheia (`100svh`), título reescalonado, CTA acessível ao polegar.
- Colagens recompostas (foto principal sangrando + foto menor sobreposta), não apenas empilhadas.
- Portfólio em 2 colunas com proporções variadas; lightbox com swipe.

## 4. Fotografia

Não há acesso às fotos reais da SG Eventos. Foram usadas **imagens demonstrativas da Unsplash**
(licença Unsplash), identificadas como tal no site e listadas em `CREDITOS.md`.
Devem ser substituídas pelos registros autorais da empresa antes da publicação.
