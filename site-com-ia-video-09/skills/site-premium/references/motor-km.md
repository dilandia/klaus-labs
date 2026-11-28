# Motor KM Motion — movimento por rolagem sem biblioteca

Arquivos: `motor/km-motion.js` (~11 KB) + `motor/km-motion.css` (~4 KB). Demonstração viva de TODOS os
efeitos: `motor/exemplo.html` (abra com `serve.mjs` da skill `site-otimizado`).

```html
<link rel="stylesheet" href="km-motion.css">
<script src="km-motion.js" defer></script>
```

Princípios do motor:
- **Sem JS, a página é legível.** Os estados escondidos só existem com `html.km-on` (o próprio motor põe).
- **Movimento reduzido é sagrado.** Com `prefers-reduced-motion`, tudo aparece pronto, cenas viram blocos normais, etapas se empilham.
- **Transforms se somam, não se sobrescrevem:** cena (`--km-t`), paralaxe (`--km-pl`), ponteiro (`--km-m`) e revelação (`--km-r`) usam variáveis separadas.
- **Suave:** o progresso da cena segue a rolagem com amortecimento (lerp) e o laço DORME quando nada se mexe (bateria).
- Não editar o motor por projeto. Efeito sob medida (movimento-assinatura) fica num `<script>` da página usando `KM.on`.

## 1. Revelações (quando o elemento entra na tela)

| Atributo | Efeito |
|---|---|
| `data-km="fade"` | aparece |
| `data-km="up"` / `down` / `left` / `right` | entra deslizando |
| `data-km="scale"` | cresce de 92% para 100% |
| `data-km="blur"` | sai do desfoque |
| `data-km="mask"` | abre de baixo para cima (ótimo em foto) |
| `data-km="words"` | título monta palavra por palavra (`data-km-stagger="60"` ms entre palavras) |
| `data-km="count" data-km-to="120"` | número sobe (`data-km-from`, `data-km-decimals`, `data-km-prefix`, `data-km-suffix`); formata no idioma do `<html lang>` |

Extras: `data-km-delay="200"` (ms), `data-km-dur="1200"` (ms).
**Regra:** `words` no máximo 2 vezes por página (abertura e pico). Número só se for REAL.

## 2. Cena presa (o visitante rola, a cena acontece)

```html
<section data-km-scene data-km-length="3">   <!-- dura 3 telas de rolagem -->
  <div class="km-stage"> … fica presa na tela … </div>
</section>
```
A seção publica `--km-p` (0 → 1). Filhos reagem:

| Atributo | Faz |
|---|---|
| `data-km-x="0,-400"` / `data-km-y="80,0"` | desloca em px |
| `data-km-scale=".6,1"` / `data-km-rotate="-8,0"` | escala / gira |
| `data-km-opacity="0,1"` | opacidade |
| `data-km-clip="100,0"` | revela por máscara (% escondido embaixo) |
| `data-km-range=".3,.8"` | só anima nesse trecho do progresso (coreografia: um depois do outro) |
| `data-km="track"` | fileira horizontal desliza inteira (o pai define a largura visível) |
| `data-km="progress"` | barra que enche (scaleX) |
| `<video data-km="scrub" muted playsinline>` | vídeo avança com a rolagem (prepare o vídeo como em `site-cinematico/references/scroll-video.md`) |
| `data-km-steps="3"` na seção + filhos `.km-step` | uma etapa por vez; o PAI das `.km-step` precisa ser `display:grid` |

Altura: o pico 3–5 telas; cenas comuns 2–3. Máximo 2 cenas de vídeo por página.

## 3. Fundo que muda com a seção

`data-km-bg="#16130F" data-km-ink="#F3EEE6"` em cada seção. Quando ela domina a tela, fundo e texto da página fazem a transição.
- Use em TODAS as seções da página (a primeira também), senão o topo herda a cor da próxima.
- 🔴 **Todo bloco com fundo próprio (card, botão, slide) define a própria `color`.** Senão, quando a página escurece, o texto do card branco fica claro sobre branco (achado no teste de 06/11).

## 4. Profundidade e ponteiro

- `data-km-parallax="0.15"` — flutua contra a rolagem (0.1 sutil, 0.3 forte). Fora de cenas presas.
- `data-km-mouse="14"` — acompanha o ponteiro (px). Ignorado em tela de toque.
- `data-km-magnet="0.3"` — botão "magnético" que puxa para o cursor.

## 5. Movimento-assinatura (código da página)

```js
KM.on("#pico", function (p) {          // p = 0..1 enquanto a cena #pico está presa
  // ex.: um traço do logo se desenha, um objeto do negócio se monta, uma cor vira outra
});
KM.calmo   // true se o visitante pediu movimento reduzido: mostre o estado final
```

## 5b. Armadilhas confirmadas (16/11/2026)
- 🔴 **`data-km="mask"` nunca revela no Chrome:** o elemento nasce com `clip-path: inset(100% ...)` e o IntersectionObserver não o enxerga entrando. Use `scale`/`up` no lugar (ou ponha o mask num filho e observe o pai).
- 🔴 **`body{overflow-x:hidden}` na página quebra TODAS as cenas presas** (o `position:sticky` some e o palco passa direto). Use `overflow-x:clip` (o motor já põe; não sobrescreva).
- 🔴 **`<video width="540" height="960">`:** o atributo `height` vira altura fixa no CSS e estica o vídeo. Ponha `video[height]{height:auto}` no CSS base.
- Seletor genérico tipo `.foto-hero img{width:100%;height:100%}` pega também o selo/miniatura do mesmo bloco. Mire na moldura (`.foto-hero .moldura img`).
- Em produção, **embuta o `km-motion.css` dentro de `<style>`** (o `<link>` externo bloqueia a primeira tela no PageSpeed). O `.js` fica com `defer`.
- Página com blocos de duas versões: `data-km-bg` em todos os blocos (inclusive faixas) para o fundo trocar suave em toda a rolagem.

## 6. Regras de combinação
- Cenas vizinhas não repetem a mesma família de efeito.
- Revelação é o "tecido" entre cenas fortes; se tudo revela, nada revela.
- Anime só `transform`, `opacity`, `clip-path`, `filter` (nunca width/height/top/left).
- Depois de montar, rode `scripts/verificar-rolagem.mjs` e LEIA os prints.
