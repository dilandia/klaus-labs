# Componentes de movimento: Canvas UI, React Bits, Uiverse

Estudado em 02/10/2026. Três bibliotecas de onde a gente **tira peças de movimento** para sites premium (e, com moderação, para o padrão). Nossos sites são **HTML/CSS/JS puro, sem framework** (1 arquivo HTML + assets, como `../exemplo-klaus/index.html`). Por isso este guia ensina sempre o caminho **sem React**.

Ponto principal: estas bibliotecas são **tempero**. A peça de movimento principal do premium continua sendo a do `tecnicas.md` (vídeo Higgsfield composto com multiply). O que sai daqui complementa: fundo de uma seção, um título, um botão, um cursor. Nunca vira o site inteiro.

---

## 1. Regras de uso (valem para as três)

1. **Uma peça de movimento forte por seção, no máximo.** Fundo WebGL + título animado + cursor custom + cards 3D na mesma dobra fica poluído e lento. Escolha uma protagonista e deixe o resto quieto.
2. **DINAMISMO (regra do Diego):** página **nunca** sai de um modelo padrão. Varie os componentes **entre páginas e entre clientes**. Não repita o mesmo fundo/hero em dois clientes seguidos. Antes de escolher, abra os sites recentes da empresa e anote no `BRIEFING.md` o que já foi usado.
3. **`prefers-reduced-motion` sempre.** Com reduce, a peça mostra **1 quadro parado** (ou só o estado final), sem loop nem parallax. Canvas UI já trata isso. **React Bits e Uiverse NÃO tratam**: você adiciona.
4. **Só anima o que está visível.** `IntersectionObserver` liga/desliga o `requestAnimationFrame`. Os componentes do React Bits rodam rAF infinito e precisam ganhar isso no porte.
5. **Limite o DPR**: `Math.min(devicePixelRatio, 1.5)` em canvas/WebGL (2 só se for peça pequena). No celular, reduza também partículas e resolução.
6. **Teste em 390px e no Safari** (iPhone real quando der). Sem rolagem lateral, sem tela preta, sem travar a rolagem. Efeito que depende de hover precisa de uma versão por toque ou estática no celular (`@media (hover:hover) and (pointer:fine)`).
7. **Lighthouse antes e depois** (mobile). Se a peça derrubar Performance mais de ~5 pontos, ou LCP/TBT pioram visivelmente, troque por uma mais leve ou carregue só no desktop. Registre os números na tarefa.
8. **Prefira CSS e canvas leve.** A ordem de escolha é: CSS puro (Uiverse, Star Border) → JS pequeno sem libs → WebGL com `ogl` (~15 KB gzip no bundle) → three.js (~170 KB gzip). Só suba de nível se o ganho visual justificar.
9. **WebGPU só com fallback.** Use o build WebGL (padrão). O build `-webgpu` do Canvas UI só serve se houver motivo e um fallback testado, porque sem WebGPU ele mostra o conteúdo sem efeito.
10. **Cores e fontes do CLIENTE.** Todo componente vem com a paleta de demo (roxo/verde neon etc.). Troque pelos tokens medidos do `design-dna.json` antes de qualquer print.
11. **Conteúdo continua HTML real.** Texto animado precisa existir no DOM (SEO, leitor de tela). Canvas decorativo leva `aria-hidden="true"` e `pointer-events:none` quando não é interativo.
12. **Licença e atribuição**: ver seção 6. Resumo: pode usar em site de cliente (inclusive pago); não pode vender/revender os componentes em si.

---

## 2. Canvas UI (canvasui.dev)

**O que é:** biblioteca do David Haz (mesmo autor do React Bits) com 35 efeitos desenhados em canvas: fluidos, vidro, fogo, partículas e objetos 3D. Repo: https://github.com/DavidHDev/canvas-ui. Docs: https://canvasui.dev/docs.

**Formatos:** cada componente sai para **React, Solid, Preact, Vue, Svelte e vanilla** (TypeScript), em dois renderizadores: **WebGL2/GLSL** (padrão, zero dependência; os "Object" usam `three`) e **WebGPU/WGSL** via `vgpu` (sufixo `-webgpu`).

**Dois tipos de componente (importante):**

| Tipo | Exemplos | Onde funciona |
|---|---|---|
| **Efeitos sobre o HTML** (pegam a página como textura) | liquid, ripple, glass, decrypt-reveal, particle-reveal, laser, canvas, cloth, shatter... | Precisam da API experimental **HTML-in-canvas** do Chrome (`chrome://flags/#canvas-draw-element` ou token de **origin trial** por domínio). **No Safari, iPhone, Firefox e Chrome comum sem token o efeito NÃO aparece**: o conteúdo fica como HTML normal, sem erro. |
| **Objetos 3D** (GLB/glTF, SVG ou imagem viram cena 3D) | particle-object, glass-object, ink-object, dithered-object, ascii-object, liquid-object | **Funcionam em todo navegador com WebGL2**, inclusive Safari/iPhone. Dependem de three.js. |

Conclusão prática: para cliente brasileiro (maioria no iPhone/Android), **use os Objetos 3D**. Os efeitos sobre HTML servem como enfeite de desktop Chrome, nunca para carregar mensagem.

**Acessibilidade e performance (verificado no código):** os vanilla checam `prefers-reduced-motion` (desligam drift/rotação/interação), usam `IntersectionObserver` para pausar fora da tela, e o Liquid para o loop quando o fluido assenta.

### Instalação (projeto com Node, para extrair o código)
```bash
npx shadcn@latest init                       # só se a pasta ainda não tem components.json
npx shadcn@latest add @canvas-ui/particle-object-vanilla
npx shadcn@latest add @canvas-ui/liquid-vanilla-webgpu   # variante WebGPU (evitar)
```
Registry no `components.json`:
```json
{ "registries": { "@canvas-ui": "https://canvasui.dev/r/{name}.json" } }
```
Sem CLI: baixe o JSON direto, que já traz o código em `files[].content`:
`https://canvasui.dev/r/<nome>-vanilla.json` (ex.: `particle-object-vanilla.json`). Os vanilla importam `../rect-cache`; pegue em `https://raw.githubusercontent.com/DavidHDev/canvas-ui/main/src/lib/rect-cache.ts`.

### MCP do shadcn (documentado, NÃO instalado)
O Canvas UI é "MCP ready": `npx shadcn@latest mcp init --client claude` registra o MCP do shadcn no Claude Code, e aí dá para pedir "mostre os componentes do registry @canvas-ui" / "adicione liquid do @canvas-ui no hero". **Instalar isso é decisão do usuário**: pergunte antes. O caminho sem MCP (baixar o JSON do registry) dá o mesmo resultado.

### Porte para HTML puro (TESTADO 02/10: Particle Object com SVG do K)
1. Baixe o vanilla + `rect-cache.ts` mantendo a estrutura `components/canvasui/X.ts` e `components/rect-cache.ts`.
2. Transpile para 1 arquivo ESM, deixando three de fora:
```bash
npx -y esbuild@0.24.0 components/canvasui/ParticleObjectVanilla.ts --bundle --format=esm --minify \
  --external:three --external:'three/addons/*' --outfile=assets/js/particle-object.js   # ~14 KB
```
3. No HTML, import map do three (fixe a versão testada) e monte:
```html
<script type="importmap">{"imports":{
  "three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js",
  "three/addons/":"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"}}</script>
<section class="hero"><canvas id="po" aria-hidden="true"></canvas><h1>…</h1></section>
<script type="module">
  import { createParticleObject } from './assets/js/particle-object.js';
  const po = createParticleObject({ canvas: document.getElementById('po') },
    { src: 'assets/logo-simbolo.svg', color: '#E31837', count: innerWidth < 900 ? 6000 : 12000 });
  addEventListener('resize', () => po && po.resize());
</script>
```
Opções úteis: `src` (GLB/SVG/PNG/WebP), `count`, `size`, `color`, `radius`, `strength`, `swirl`, `spring`, `autoRotate`, `orbit`, `zoom`, `onLoad`.
4. Efeitos sobre HTML (liquid, ripple...): a API é `createX({ source, content, output }, opções)`, onde `source` é um `<canvas layoutsubtree>` contendo o `content` e `output` é o canvas WebGL. **Antes de montar, chame `supportsHtmlInCanvas()`**. Se der `false`, não crie os canvases: deixe o HTML normal. Para o efeito aparecer no Chrome dos visitantes é preciso registrar o domínio no origin trial do Chrome (https://developer.chrome.com/blog/html-in-canvas-origin-trial) e servir o token por `<meta http-equiv="origin-trial">`. Isso tem prazo de validade e depende de aprovação do usuário.

**Peso:** o vanilla tem ~15–35 KB minificado; o three.js soma ~170 KB gzip (carregue só na página que usa, com `type="module"`, que já é deferido). Os efeitos sobre HTML não têm dependência, mas custam GPU (simulação de fluido).

---

## 3. React Bits (reactbits.dev)

**O que é:** a maior coleção de componentes animados para React (200+): animações de texto, fundos, UI e microinterações. Repo: https://github.com/DavidHDev/react-bits (48k estrelas, ativo). Docs: https://reactbits.dev/get-started/index.

**Formatos:** **só React**, em 4 variantes (JS-CSS, JS-TW, TS-CSS, TS-TW). Há ports oficiais em Vue (vue-bits.dev) e Svelte (sveltebits.xyz). **Não existe versão vanilla.** Dependências típicas: `ogl` (fundos WebGL), `three`/`@react-three/fiber` (alguns fundos 3D), `gsap` (+ScrollTrigger/SplitText/InertiaPlugin), `motion/react` (antigo framer-motion), `lenis`.

**Instalação (em projeto React):** `npx shadcn@latest add @react-bits/BlurText-TS-TW` ou jsrepo. Cada página de componente mostra o comando. Para nós, o útil é **ler o código** e portar: `https://raw.githubusercontent.com/DavidHDev/react-bits/main/src/content/<Categoria>/<Nome>/<Nome>.jsx` (+ `.css`). Categorias: `TextAnimations`, `Animations`, `Components`, `Backgrounds`, `Micro`.

**Acessibilidade:** os componentes **não** checam `prefers-reduced-motion`, rodam `requestAnimationFrame` sem parar fora da tela e não limitam o DPR. **No porte você adiciona os três** (o modelo abaixo já faz).

### Como portar (grau de dificuldade)
- **Só CSS** (Star Border, Glare Hover, Spotlight Card): copie o `.css`, troque `style={{...}}` por CSS variables e o JSX por HTML. 5 minutos.
- **Fundos WebGL com `ogl`** (Aurora, Grainient, Light Rays, Threads, Iridescence, Soft Aurora, Circular Gallery): o shader (`VERT`/`FRAG`) e o corpo do `useEffect` já são JS puro. Copie, troque `useRef/props` por parâmetros de uma função `mountX(el, opções)`, troque o `return () => {}` por uma função de destruir, e empacote o `ogl` com esbuild (tree-shaking → ~15 KB gzip). Testado com a Aurora: 1 arquivo de ~50 KB / 15 KB gzip.
```bash
npm i ogl@1.0.11
npx -y esbuild@0.24.0 aurora.src.js --bundle --format=esm --minify --outfile=assets/js/aurora.min.js
```
- **GSAP** (Split Text, Scroll Reveal, Dot Grid, Flowing Menu, Staggered Menu): GSAP roda direto no vanilla (`https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js` + plugins). Desde 2025 o GSAP é gratuito, inclusive SplitText e InertiaPlugin. Reescreva a lógica do `useGSAP/useEffect` em cima de `document.querySelector`.
- **`motion/react`** (Blur Text, Shiny Text, Tilted Card, Count Up, Rotating Text): não use a lib. Refaça com CSS transitions + `IntersectionObserver` ou Web Animations API (`el.animate(...)`). Fica mais leve.
- **`@react-three/fiber`** (Silk, Beams, Fluid Glass, Lanyard): porte trabalhoso. Prefira um equivalente `ogl` ou um Objeto do Canvas UI.

Molde do porte:
```js
export function mountX(el, o = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new Renderer({ alpha: true, dpr: Math.min(devicePixelRatio || 1, 1.5) });
  // ...shader/programa copiados do componente...
  let raf = 0, on = false;
  const frame = t => { if (!on) return; raf = requestAnimationFrame(frame); /* uTime = t*0.001 */ render(); };
  const io = new IntersectionObserver(([e]) => { on = e.isIntersecting && !reduce; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(frame); });
  io.observe(el); if (reduce) render();   // 1 quadro parado
  return () => { on = false; io.disconnect(); /* loseContext + remove */ };
}
```

---

## 4. Uiverse Galaxy (uiverse.io)

**O que é:** mais de 3.000 elementos da comunidade (botões, cards, loaders, toggles, inputs, tooltips, patterns), em **HTML + CSS puro** ou Tailwind. Repo-arquivo: https://github.com/uiverse-io/galaxy (atualização parou em set/2024; o site https://uiverse.io/elements tem o acervo vivo). **Nenhum elemento do Galaxy usa JS**: todos funcionam direto no nosso HTML.

**Como usar:** abra a página do elemento (`https://uiverse.io/<autor>/<slug>`), copie HTML + CSS (botão "Copy") ou pegue o arquivo `Categoria/<autor>_<slug>.html` no repo. Antes de colar:
1. **Renomeie as classes** com prefixo (`.uv-swipe`, `.uv-card`...). Elas usam nomes genéricos (`.container`, `.card`, `.button`) que **colidem** com o CSS do site.
2. Troque cores e fontes pelos tokens do cliente; ajuste tamanhos fixos (`width:300px`) para `clamp()`/`%`.
3. **Corrija acessibilidade**: `<a>` sem `href` vira `<a href>` ou `<button>`; checkbox com `display:none` vira visualmente oculto mas focável; adicione `:focus-visible` igual ao `:hover`.
4. Adicione `@media (prefers-reduced-motion: reduce){ *{animation:none!important;transition:none!important} }` no escopo do componente (só 7 de ~3.800 elementos tratam isso).
5. Efeito que só acontece no hover (flip card, 3D) precisa de alternativa no toque: virar por clique/`:focus-within` ou mostrar os dois lados empilhados no celular.
6. Confira o CSS: há erros de digitação em alguns (ex.: `rgba(255, , 204, 1)`).

Qualidade varia muito. A maioria é "demo de CodePen". Para premium, use só elementos sóbrios e sempre reestilizados.

---

## 5. Catálogo curado (30)

Custo: **baixo** = CSS/JS mínimo · **médio** = canvas 2D, GSAP ou ogl pequeno · **alto** = simulação/three.js/GPU contínua.
"Sem React?": **sim** = cola direto · **porte** = receita da seção 3 · **sim (vanilla)** = build oficial vanilla.

### Canvas UI (10) — https://canvasui.dev/docs/components/<nome>
| # | Componente | O que faz | Onde usar | Formato / Sem React? | Custo | Moderação |
|---|---|---|---|---|---|---|
| 1 | [Particle Object](https://canvasui.dev/docs/components/particle-object) | Logo/SVG/modelo vira nuvem de partículas que o cursor espalha e voltam ao lugar | Hero (símbolo do logo), abertura de seção "sobre" | WebGL + three · **sim (vanilla), testado** | alto | 1 por site; reduzir `count` no celular |
| 2 | [Glass Object](https://canvasui.dev/docs/components/glass-object) | Logo/produto vira objeto de vidro líquido com refração e dispersão | Hero de marca premium (joia, estética, imobiliário de luxo) | WebGL + three · sim (vanilla) | alto | Peça protagonista; nada mais pesado na dobra |
| 3 | [Ink Object](https://canvasui.dev/docs/components/ink-object) | Objeto desenhado como traço de nanquim/pincel seco | Marcas artesanais, tattoo, gastronomia autoral | WebGL + three · sim (vanilla) | médio-alto | Combina com paleta clara/papel |
| 4 | [Dithered Object](https://canvasui.dev/docs/components/dithered-object) | Objeto em dither 1-bit (Bayer/halftone) | Editorial, tech, estúdios criativos | WebGL + three · sim (vanilla) | médio | Bom em fundo claro, monocromático |
| 5 | [ASCII Object](https://canvasui.dev/docs/components/ascii-object) | Objeto redesenhado em caracteres ASCII | Tech, SaaS, I.A., agência digital | WebGL + three · sim (vanilla) | médio | Só para marcas com tom tech |
| 6 | [Liquid Object](https://canvasui.dev/docs/components/liquid-object) | Objeto arrastado por fluido com franjas cromáticas | Lançamento de produto, bebidas, cosméticos | WebGL + three · sim (vanilla) | alto | Desktop primeiro; testar no iPhone |
| 7 | [Ripple](https://canvasui.dev/docs/components/ripple) | Ondas de água a cada clique, refratando a página | Seção de destaque (spa, piscina, bebida) | WebGL · sim (vanilla) · **só Chrome c/ origin trial** | médio | Enfeite de desktop; não carregar mensagem |
| 8 | [Particle Reveal](https://canvasui.dev/docs/components/particle-reveal) | Página vira poeira que se forma em UI nítida sob o cursor | Seção de impacto/manifesto | WebGL · sim (vanilla) · só Chrome c/ trial | alto | Texto precisa ser legível sem o efeito |
| 9 | [Laser](https://canvasui.dev/docs/components/laser) | Feixe de laser no rodapé da tela "imprime" o conteúdo ao rolar | Página de lançamento/tech | WebGL · sim (vanilla) · só Chrome c/ trial | médio | Fallback = conteúdo normal |
| 10 | [Canvas](https://canvasui.dev/docs/components/canvas) | Pinta a página sobre tela de artista (fibra, grão, retícula), texto nítido | Galeria, ateliê, marca artesanal | WebGL · sim (vanilla) · só Chrome c/ trial | baixo-médio | Para textura, prefira uma imagem de ruído em CSS (funciona em todo lugar) |

### React Bits (10) — todos exigem porte
| # | Componente | O que faz | Onde usar | Formato / Sem React? | Custo | Moderação |
|---|---|---|---|---|---|---|
| 11 | [Aurora](https://reactbits.dev/backgrounds/aurora) | Faixas de aurora suaves em degradê animado | Fundo de hero ou CTA escuro | ogl/WebGL · **porte testado** (`portes/aurora.*`) | médio | Cores do cliente em tom fechado; 1 seção |
| 12 | [Grainient](https://reactbits.dev/backgrounds/grainient) | Degradê fluido com granulado de filme | Fundo de seção "sobre"/manifesto, cards grandes | ogl · porte (molde Aurora) | médio | Ótimo substituto "vivo" de fundo liso |
| 13 | [Light Rays](https://reactbits.dev/backgrounds/light-rays) | Raios de luz volumétricos vindos do topo | Hero escuro, seção de produto | ogl · porte | médio | Não somar com vídeo atrás |
| 14 | [Threads](https://reactbits.dev/backgrounds/threads) | Linhas finas ondulando, reagem ao mouse | Fundo de seção de serviços, rodapé | ogl · porte | médio | Bom em fundo claro, discreto |
| 15 | [Dot Grid](https://reactbits.dev/backgrounds/dot-grid) | Grade de pontos que acende/empurra perto do cursor | Painéis "tech", seção de números | canvas 2D + GSAP Inertia · porte | baixo-médio | Desligar interação no toque |
| 16 | [Split Text](https://reactbits.dev/text-animations/split-text) | Título entra letra a letra/palavra a palavra ao rolar | Títulos de seção (não todos) | GSAP SplitText+ScrollTrigger · porte fácil | baixo | Máx. 2–3 títulos por página; já temos `.hero h1 .ln` |
| 17 | [Scroll Reveal](https://reactbits.dev/text-animations/scroll-reveal) | Parágrafo ganha opacidade/blur palavra a palavra conforme a rolagem | Manifesto, frase-conceito | GSAP ScrollTrigger · porte | baixo | 1 por página |
| 18 | [Star Border](https://reactbits.dev/animations/star-border) | Brilho correndo pela borda do botão/card | CTA principal, plano em destaque | CSS puro · **sim** (copiar CSS) | baixo | Só no CTA mais importante |
| 19 | [Spotlight Card](https://reactbits.dev/components/spotlight-card) | Luz radial segue o mouse dentro do card | Cards de serviços/planos | CSS + 3 linhas JS · sim | baixo | Desktop; no toque fica estático |
| 20 | [Logo Loop](https://reactbits.dev/animations/logo-loop) | Faixa infinita de logos com fade nas bordas e pausa no hover | "Clientes/parceiros", selos | sem deps (CSS/JS) · porte fácil | baixo | Só com logos reais e autorizados |

Extras bons (mesma lógica de porte): [Gradual Blur](https://reactbits.dev/animations/gradual-blur) (desfoque nas bordas da rolagem), [Count Up](https://reactbits.dev/text-animations/count-up) (números; já temos `[data-count]`), [Circular Text](https://reactbits.dev/text-animations/circular-text) (já temos `.badge`), [Magnet](https://reactbits.dev/animations/magnet), [Tilted Card](https://reactbits.dev/components/tilted-card), [Flowing Menu](https://reactbits.dev/components/flowing-menu), [Glare Hover](https://reactbits.dev/animations/glare-hover).

### Uiverse (10) — CSS puro, cola direto (com os 6 ajustes da seção 4)
| # | Elemento | O que faz | Onde usar | Formato | Custo | Moderação |
|---|---|---|---|---|---|---|
| 21 | [xantha01/fresh-earwig-7](https://uiverse.io/xantha01/fresh-earwig-7) | Pílula "Get Started" com círculo da seta que desliza para o outro lado | CTA secundário, "Ver case" | CSS · sim | baixo | Trocar `<a>` sem href |
| 22 | [vinodjangid07/lucky-bulldog-57](https://uiverse.io/vinodjangid07/lucky-bulldog-57) | Pílula escura "let's go" com seta animada em bolinha | CTA de seção, próximo passo | CSS · sim | baixo | Seta em loop: parar com reduce |
| 23 | [adamgiebl/wise-moth-35](https://uiverse.io/adamgiebl/wise-moth-35) | Botão escuro metálico/prata com ícone, sóbrio | CTA em site escuro de luxo | CSS · sim | baixo | Casa com o acento metálico do playbook premium |
| 24 | [Creatlydev/fresh-goose-83](https://uiverse.io/Creatlydev/fresh-goose-83) | Botão circular com texto girando em volta e seta que troca no hover | Selo de "fale conosco"/"ver mais" | CSS · sim | baixo | Alternativa ao nosso `.badge`; não usar os dois |
| 25 | [Dashrath-Sharma/wet-zebra-95](https://uiverse.io/Dashrath-Sharma/wet-zebra-95) | Botão minimalista com cantoneiras que se fecham no hover | Links de navegação, "saiba mais" | CSS · sim | baixo | Bom em site claro/editorial |
| 26 | [ahmedyasserdev/cuddly-gecko-77](https://uiverse.io/ahmedyasserdev/cuddly-gecko-77) | Card que gira em 3D e mostra o verso | Serviços (frente = nome, verso = detalhe) | CSS · sim | baixo | No toque: virar por clique ou empilhar |
| 27 | [IWhat1/cold-frog-10](https://uiverse.io/IWhat1/cold-frog-10) | Flip card vertical com degradê | Planos, "antes/depois" | CSS · sim | baixo | Refazer o degradê com as cores do cliente |
| 28 | [tarantino421/evil-squid-86](https://uiverse.io/tarantino421/evil-squid-86) | Ícone hambúrguer que vira seta | Botão do menu tela cheia | CSS (checkbox) · sim | baixo | Tornar focável (não `display:none`) + `aria-expanded` |
| 29 | [adamgiebl/curvy-earwig-79](https://uiverse.io/adamgiebl/curvy-earwig-79) | Fundo de grade fina escura (CSS gradient) | Painéis tech escuros (`.pn`), seção de KPIs | CSS · sim | baixo | Opacidade baixa; é textura, não protagonista |
| 30 | [adilsarfraz02/sweet-termite-95](https://uiverse.io/adilsarfraz02/sweet-termite-95) | Fundo de pontos espaçados (CSS radial-gradient) | Fundo de seção clara alternada | CSS · sim | baixo | Trocar a cor de fundo pelo token do cliente |

Extras: [csozidev/fat-eagle-48](https://uiverse.io/csozidev/fat-eagle-48) (texto "Loading" em onda, para pré-carregador curto), [csemszepp/modern-zebra-66](https://uiverse.io/csemszepp/modern-zebra-66) (padrão de cubos escuro sutil).

### Combinações sugeridas (para variar entre páginas)
- **Escuro tech/agência:** hero com ASCII Object ou Dithered Object · títulos com Split Text · painéis com grade #29 · CTA Star Border.
- **Luxo/imobiliário:** vídeo Higgsfield no hero (padrão) · seção "sobre" com Grainient em tons do cliente · botão metálico #23 · Logo Loop de parceiros.
- **Artesanal/tattoo/gastronomia:** Ink Object do símbolo · fundo de pontos #30 em papel · Scroll Reveal no manifesto · flip cards #26 para serviços.
- **Lançamento de produto:** Glass Object ou Liquid Object do produto · Light Rays atrás do CTA · Spotlight Card nos planos.
Cada site usa **uma** dessas direções e troca pelo menos 2 peças em relação ao site anterior da mesma empresa.

---

## 6. Licenças

| Biblioteca | Licença | Pode usar em site comercial de cliente? | Atribuição |
|---|---|---|---|
| **Canvas UI** | MIT + **Commons Clause** (David Haz, 2026) | **Sim**, "including for any commercial purpose", como parte de um site/app/produto. | Manter o aviso de copyright/licença no arquivo fonte (comentário no topo do JS). Crédito visível não é exigido. |
| **React Bits** | MIT + **Commons Clause** (David Haz, 2026) | **Sim**, mesmo texto. | Igual ao Canvas UI. |
| **Uiverse Galaxy** | **MIT** (Uiverse.io, 2023) | **Sim**, sem restrição. | Não obrigatória; eles pedem crédito ao autor + Uiverse.io. Mantenha o comentário `/* From Uiverse.io by <autor> */` no CSS. |

**O que a Commons Clause PROÍBE:** vender, sublicenciar ou redistribuir **os componentes em si**, sozinhos, em pacote ou **como versão portada**. Na prática:
- ✅ Site de cliente usando o componente (inclusive cobrando pelo site) — pode.
- ❌ Vender/entregar um "kit de componentes animados", template para revenda, biblioteca com os portes, ou publicar os portes como pacote/repo público — não pode.

---

## 7. Checklist rápido antes de entregar uma página com estes componentes
- [ ] No máximo 1 peça forte por seção; página diferente da anterior (anotado no BRIEFING).
- [ ] Cores/fontes do cliente aplicadas (nenhum roxo/neon de demo sobrando).
- [ ] `prefers-reduced-motion` testado (DevTools → Rendering → Emulate) = quadro parado.
- [ ] IntersectionObserver pausando; DPR ≤ 1.5; partículas reduzidas no celular.
- [ ] 390px e 360px sem rolagem lateral; Safari/iPhone sem tela preta; efeito hover tem versão por toque.
- [ ] Efeitos HTML-in-canvas do Canvas UI: página fica perfeita SEM o efeito (é o que o iPhone vê).
- [ ] Lighthouse mobile antes/depois registrado na tarefa.
- [ ] Aviso de licença no topo de cada JS portado; comentário Uiverse mantido.
