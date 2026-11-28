---
name: site-otimizado
description: Checklist OBRIGATÓRIO de performance + acessibilidade para TODO site, landing page ou página HTML, para chegar a 100/100 no PageSpeed. Fontes self-host woff2, ícones SVG inline (sem lucide/unpkg), imagens WebP, scripts com defer, axe-core com 0 violações, medição com Lighthouse. Use SEMPRE ao criar, editar ou publicar qualquer página HTML, antes de dizer que está pronta.
---

# Site otimizado ao máximo — padrão obrigatório

Regra: **todo site sai otimizado ao máximo, sem esperar alguém pedir.** Quem espera carregar vai embora; o PageSpeed mobile é o placar.

Meta: PageSpeed mobile **Performance ≥ 95 (buscar 100), Acessibilidade 100, Boas práticas 100, SEO 100**.

## O que sempre fazer (nesta ordem)

1. **Imagens → WebP** (`ffmpeg -i foto.jpg -vf "scale='min(900,iw)':-2" -c:v libwebp -quality 80 foto.webp`), 30–80 KB cada. `<img>` com `width`/`height` reais, `decoding="async"` e `loading="lazy"` (menos a da 1ª dobra: `fetchpriority="high"` + `<link rel="preload" as="image">`). Vídeo: `preload="none"` + `poster` em WebP. Favicon PNG 64 px, nunca a foto grande.
2. **Fontes self-host, NUNCA `fonts.googleapis.com`** (o CSS do Google bloqueia a renderização). Baixar só o subset `latin` em woff2 (cobre português), `@font-face` inline com `font-display:swap`, `<link rel="preload" as="font" type="font/woff2" crossorigin>` só para as 1–2 fontes da 1ª dobra. Fontes variáveis (Inter, Hanken Grotesk) = 1 arquivo para todos os pesos. Guardar em `/assets/fonts/`.
   - Como obter o woff2: `curl -A "<User-Agent do Chrome completo>" "https://fonts.googleapis.com/css2?family=...&display=swap"` e baixar as URLs do bloco `/* latin */`.
3. **Ícones = SVG inline (sprite `<symbol>` + `<use>`), NUNCA lucide/FontAwesome via CDN.** Pegar os SVGs de `https://unpkg.com/lucide-static@0.460.0/icons/<nome>.svg` e embutir só os usados. Sem `lucide.createIcons()` (evita JS bloqueante e salto de layout). **Sem emoji como ícone.**
4. **Scripts:** `defer` em tudo que não precisa rodar antes do HTML (Pixel, Analytics, chat). Nada de biblioteca grande para uma coisa pequena. GSAP/Lenis só se a página realmente depende.
5. **CSS crítico inline** no `<head>` (páginas de 1 arquivo), sem `@import`, sem frameworks via CDN. CSS de biblioteca própria também vai inline: `<link>` externo bloqueia a primeira tela.
6. **Acessibilidade (axe-core = 0 violações):**
   - uma `<main>` envolvendo o conteúdo (menos `<footer>` e barras fixas); barra fixa/CTA com `role="region" aria-label="..."`;
   - contraste AA ≥ 4.5:1 (cinzas de texto ≥ `#5a6872` sobre fundo claro; vermelho pequeno sobre claro: escureça até passar);
   - `role="tablist"` só se houver `role="tab"` nos filhos; senão `role="group" aria-label`;
   - ícones decorativos `aria-hidden="true"`, `alt` em toda imagem, `lang="pt-BR"`, 1 único `<h1>`, botões/links com nome.
7. **SEO básico:** `<title>` único, meta description ≤ 155 caracteres, `og:image`, `link rel="canonical"`.
8. **Cache e compressão** no servidor: gzip/brotli em html/css/js/svg, `Cache-Control` longo em fontes/imagens/vídeos; HTML `no-cache`. (Na Hostinger, o LiteSpeed já comprime; cache longo vai no `.htaccess`.)

## Scripts prontos (`scripts/`)

- `serve.mjs <pasta>` — servidor local na porta 8765 (com suporte a vídeo), para testar sem instalar nada além do Node.
- `otimizar.mjs <raiz> <pagina/index.html> ...` — exemplo de automação: troca Google Fonts por self-host, troca `<i data-lucide>` por sprite inline, põe `decoding="async"` nas imagens e faz backup antes. Espera `mp/fonts/*.woff2` e `mp/icons/<nome>.svg` na raiz; fonte nova → acrescente em `FACES`.

## Verificação antes de publicar

1. `node scripts/serve.mjs <pasta>` e abrir em 390 px: fontes carregadas, ícones aparecendo, nada de `unpkg`/`googleapis` nas requisições.
2. Rodar o **axe-core** (`https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.2/axe.min.js`) com `wcag2a, wcag2aa, best-practice` → **0 violações**.
3. Medir com Lighthouse (mesma nota do PageSpeed):
   `npx -y lighthouse@12 http://localhost:8765 --form-factor=mobile --chrome-flags="--headless=new" --view`
4. Depois de publicar, medir de novo na URL real em https://pagespeed.web.dev. **Nunca diga a nota sem medir.** Se Performance < 95, abrir o relatório e atacar o que ele aponta (LCP, CLS, JS não usado).

## Armadilhas que derrubam a nota

- **Animação infinita (flutuar, pulsar)** derruba a Performance (Speed Index alto): a página nunca "para". Inicie a animação só na 1ª interação (classe no `<html>` em `scroll`/`touchstart`/`pointermove`).
- Imagem que é o LCP (a maior da 1ª dobra) **sem `loading="lazy"`**, com `fetchpriority="high"` + `preload`.
- Ilustração decorativa no tamanho de exibição ×2 (96 px na tela → 200 px), não 1024.
- `width`/`height` com a proporção REAL da imagem; em `display:flex` usar `align-items:flex-end`, senão a imagem estica e o Lighthouse acusa `image-aspect-ratio`.
- `<video width height>`: pôr `video[height]{height:auto}` no CSS.
- CDN na frente do site (Cloudflare etc.) guarda HTML antigo: depois de publicar, limpe o cache.
