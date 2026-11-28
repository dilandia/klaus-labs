# Vídeo na rolagem — código e ffmpeg

Os exemplos abaixo (A, B e GSAP) foram testados (Chromium, 1440×900, 390×844 e 360×800): o frame muda com a rolagem (0% → 0s, 30% → 3s, 95% → 9,5s num vídeo de 10s), o texto certo aparece em cada trecho, 0 overflow, 0 erro de JS. Copiar, trocar tokens/textos e caminhos.

## Qual usar
| | A) `<video>` + currentTime | B) Frames WebP em `<canvas>` |
|---|---|---|
| Quando | Padrão. 1 arquivo, simples | Scrub travando no iOS/Android, ou qualidade máxima (é o que o pear.no usa) |
| Peso típico | 4–12 MB desktop, 2–6 MB mobile | 120 frames × 40–120 KB = 5–14 MB (carrega progressivo) |
| Suavidade | Depende do GOP (keyint) e do decoder | Perfeita, frame exato |
| Cuidado | Reencodar com keyint baixo; `Accept-Ranges` no servidor | Muitas requisições; limitar 6 paralelas; manifest |

Alternativa com biblioteca: GSAP ScrollTrigger (ver final). O JS puro abaixo já faz pin (sticky), scrub suavizado e textos por progresso sem dependência.

## 1. Preparar a mídia (ffmpeg)

Fonte: `midia/raw/tour.mp4` (saída do Higgsfield, 16:9) e `midia/raw/tour-9x16.mp4` (vertical). Sem áudio em tudo.

```bash
# 0) Juntar clipes encadeados (último frame do clipe N = primeiro do N+1) e remover o frame repetido da emenda
ffmpeg -i c1.mp4 -i c2.mp4 -i c3.mp4 -filter_complex \
 "[1:v]trim=start_frame=1,setpts=PTS-STARTPTS[b];[2:v]trim=start_frame=1,setpts=PTS-STARTPTS[c];\
  [0:v][b][c]concat=n=3:v=1:a=0,fps=24[v]" -map "[v]" -c:v libx264 -crf 16 -preset slow midia/raw/tour.mp4

# A1) Desktop MP4 H.264 — GOP curto (keyframe a cada 6 frames), sem B-frames = seek rápido
ffmpeg -y -i midia/raw/tour.mp4 -an -vf "scale=1920:-2:flags=lanczos,fps=24" \
 -c:v libx264 -preset slow -crf 23 -g 6 -keyint_min 6 -sc_threshold 0 -bf 0 \
 -pix_fmt yuv420p -movflags +faststart midia/tour-1920.mp4

# A2) Desktop WebM VP9 (Chrome/Firefox/Android preferem; menor)
ffmpeg -y -i midia/raw/tour.mp4 -an -vf "scale=1920:-2:flags=lanczos,fps=24" \
 -c:v libvpx-vp9 -b:v 0 -crf 34 -g 6 -row-mt 1 -deadline good -cpu-used 2 midia/tour-1920.webm

# A3) Mobile vertical 720 (da versão 9:16; se só houver 16:9, recortar: crop=ih*9/16:ih:(iw-ih*9/16)*0.5:0 — ajuste 0.5 para enquadrar o assunto)
ffmpeg -y -i midia/raw/tour-9x16.mp4 -an -vf "scale=720:-2:flags=lanczos,fps=24" \
 -c:v libx264 -preset slow -crf 25 -g 6 -keyint_min 6 -sc_threshold 0 -bf 0 \
 -pix_fmt yuv420p -movflags +faststart midia/tour-720v.mp4
ffmpeg -y -i midia/raw/tour-9x16.mp4 -an -vf "scale=720:-2:flags=lanczos,fps=24" \
 -c:v libvpx-vp9 -b:v 0 -crf 36 -g 6 -row-mt 1 -deadline good -cpu-used 2 midia/tour-720v.webm

# Scrub ainda engasgando? all-intra (todo frame é keyframe): troque "-g 6 -keyint_min 6" por "-g 1" e suba o crf (26–28) — fica 2–4x maior.

# Posters (1º frame, 1ª dobra, preload)
ffmpeg -y -i midia/tour-1920.mp4 -frames:v 1 -c:v libwebp -quality 78 midia/poster-1920.webp
ffmpeg -y -i midia/tour-720v.mp4 -frames:v 1 -c:v libwebp -quality 78 midia/poster-720v.webp

# B) Sequência de frames (12 fps basta com lerp; ~120 frames p/ 10s). 1440 desktop / 768 mobile (igual pear.no)
mkdir -p midia/frames/1440 midia/frames/768
ffmpeg -y -i midia/raw/tour.mp4 -vf "fps=12,scale=1440:-2:flags=lanczos" -c:v libwebp -quality 72 midia/frames/1440/f_%03d.webp
ffmpeg -y -i midia/raw/tour-9x16.mp4 -vf "fps=12,scale=768:-2:flags=lanczos" -c:v libwebp -quality 70 midia/frames/768/f_%03d.webp
for d in 1440 768; do echo "{\"count\":$(ls midia/frames/$d/*.webp | wc -l),\"pad\":3}" > midia/frames/$d/manifest.json; done

# Conferências
ffprobe -v error -select_streams v -show_entries frame=pict_type -of csv=p=0 midia/tour-1920.mp4 | sort | uniq -c   # I a cada 6
ls -la midia/ ; du -sh midia/frames/*
```
Metas: desktop ≤ 8–12 MB, mobile ≤ 4–6 MB, poster ≤ 80 KB. Passou disso: baixar crf/resolução, encurtar, ou 20 fps.
Servidor: nginx já serve `Accept-Ranges: bytes` (obrigatório para seek); `/midia/` com `Cache-Control: public, max-age=31536000, immutable` e nome novo ao trocar arquivo.

## 2. Variante A — `<video>` scrub + textos por progresso (arquivo completo)

- `data-in`/`data-out` (0–1) definem quando cada texto aparece. Mapear da shot list.
- `--h` da seção = duração da experiência (700vh ≈ 5–7 "telas" de rolagem).
- Lerp `0.12`: menor = mais "manteiga", maior = mais seco.

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Tour do imóvel</title>
<link rel="preload" as="image" href="midia/poster-1920.webp" media="(min-width: 769px)" fetchpriority="high">
<link rel="preload" as="image" href="midia/poster-720v.webp" media="(max-width: 768px)" fetchpriority="high">
<style>
  :root{--bg:#0b0b0c;--fg:#f4f1ea;--muted:#b9b3a8;--accent:#c9a45c;--ease:cubic-bezier(.22,1,.36,1)}
  *{box-sizing:border-box;margin:0}
  html,body{background:var(--bg);color:var(--fg);font-family:system-ui,sans-serif;overflow-x:clip}
  /* ===== SEÇÃO CINE (pin via sticky) ===== */
  .cine{position:relative;height:var(--h,700vh)}
  .cine__sticky{position:sticky;top:0;height:100svh;overflow:hidden}
  .cine__media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000}
  /* área de leitura: escurece o lado do texto */
  .cine__sticky::after{content:"";position:absolute;inset:0;pointer-events:none;
    background:linear-gradient(90deg,rgba(0,0,0,.72) 0%,rgba(0,0,0,.35) 38%,rgba(0,0,0,0) 60%),
               linear-gradient(0deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,0) 35%)}
  .cine__step{position:absolute;z-index:2;left:clamp(16px,6vw,96px);bottom:clamp(96px,16vh,180px);
    max-width:min(520px,calc(100vw - 32px));opacity:0;transform:translateY(24px);
    transition:opacity .7s var(--ease),transform .7s var(--ease);pointer-events:none}
  .cine__step.on{opacity:1;transform:none;pointer-events:auto}
  .cine__step small{display:block;letter-spacing:.18em;text-transform:uppercase;font-size:12px;color:var(--accent);margin-bottom:12px}
  .cine__step h1,.cine__step h2{font-size:clamp(32px,5vw,64px);line-height:1.02;font-weight:500;letter-spacing:-.02em}
  .cine__step p{margin-top:14px;font-size:clamp(15px,1.3vw,18px);line-height:1.5;color:var(--muted)}
  /* capítulos + progresso: lateral no desktop, barra no topo no mobile */
  .cine__nav{position:absolute;z-index:3;left:clamp(8px,1.5vw,24px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column}
  .cine__nav button{all:unset;cursor:pointer;width:44px;height:44px;display:grid;place-items:center}
  .cine__nav button::before{content:"";width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.35);transition:.3s}
  .cine__nav button.on::before{background:var(--accent);transform:scale(1.8)}
  .cine__bar{position:absolute;z-index:3;right:clamp(16px,2vw,32px);top:20vh;bottom:20vh;width:2px;background:rgba(255,255,255,.15)}
  .cine__bar i{position:absolute;inset:0;background:var(--accent);transform-origin:top;transform:scaleY(0)}
  @media (max-width:768px){
    .cine__sticky::after{background:linear-gradient(0deg,rgba(0,0,0,.8) 0%,rgba(0,0,0,.2) 45%,rgba(0,0,0,0) 65%)}
    .cine__step{bottom:72px}
    .cine__nav{display:none}
    .cine__bar{top:0;left:0;right:0;bottom:auto;width:auto;height:3px}
    .cine__bar i{transform-origin:left;transform:scaleX(0)}
  }
  /* prefers-reduced-motion: poster fixo + textos empilhados */
  .cine.is-static{height:auto}
  .cine.is-static .cine__sticky{position:relative;height:auto;min-height:100svh;padding:20vh 0 10vh}
  .cine.is-static .cine__step{position:relative;left:auto;bottom:auto;opacity:1;transform:none;margin:0 16px 48px clamp(16px,6vw,96px)}
  .cine.is-static .cine__nav,.cine.is-static .cine__bar{display:none}
  .depois{min-height:100vh;padding:120px clamp(16px,6vw,96px)}
</style>
</head>
<body>
<section class="cine" style="--h:700vh" aria-label="Tour pelo imóvel">
  <div class="cine__sticky">
    <video class="cine__media" muted playsinline preload="none" aria-hidden="true"
      data-desktop="midia/tour-1920" data-mobile="midia/tour-720v"
      data-poster-desktop="midia/poster-1920.webp" data-poster-mobile="midia/poster-720v.webp"></video>

    <!-- data-in / data-out = progresso da seção (0 a 1) em que o texto fica visível -->
    <div class="cine__step" data-in="0" data-out=".16">
      <small>Residência Alto da Serra</small>
      <h1>Uma casa desenhada para a luz</h1>
      <p>Role para conhecer por dentro.</p>
    </div>
    <div class="cine__step" data-in=".22" data-out=".38"><small>Fachada</small><h2>Concreto, madeira e vidro</h2></div>
    <div class="cine__step" data-in=".44" data-out=".58"><small>Living</small><h2>Pé-direito duplo</h2></div>
    <div class="cine__step" data-in=".64" data-out=".78"><small>Suíte master</small><h2>Vista para o vale</h2></div>
    <div class="cine__step" data-in=".84" data-out="1.01"><small>Agende</small><h2>Visite pessoalmente</h2><p><a href="#contato" style="color:var(--accent)">Falar no WhatsApp</a></p></div>

    <nav class="cine__nav" aria-label="Capítulos do tour"></nav>
    <div class="cine__bar" aria-hidden="true"><i></i></div>
  </div>
</section>
<section class="depois" id="contato"><h2>Resto da página (galeria, planta, FAQ, CTA)</h2></section>

<script>
(() => {
  const sec = document.querySelector('.cine');
  const video = sec.querySelector('.cine__media');
  const steps = [...sec.querySelectorAll('.cine__step')];
  const bar = sec.querySelector('.cine__bar i');
  const nav = sec.querySelector('.cine__nav');
  const mobile = matchMedia('(max-width: 768px)').matches;
  video.poster = mobile ? video.dataset.posterMobile : video.dataset.posterDesktop;

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    sec.classList.add('is-static');
    video.style.position = 'fixed';
    return;
  }

  // arquivo certo para o dispositivo + formato suportado (WebM VP9 > MP4 H.264)
  const base = mobile ? video.dataset.mobile : video.dataset.desktop;
  const webm = video.canPlayType('video/webm; codecs="vp9"') !== '';
  video.src = base + (webm ? '.webm' : '.mp4');
  video.preload = 'auto';
  video.load();

  let dur = 0, target = 0, current = 0, lastP = -1;
  video.addEventListener('loadedmetadata', () => { dur = video.duration; });
  // iOS/Safari: um play() seguido de pause() libera a pintura dos frames no seek
  video.addEventListener('loadeddata', () => {
    const p = video.play(); if (p) p.then(() => video.pause()).catch(() => {});
  }, { once: true });

  const total = () => sec.offsetHeight - innerHeight;
  const progress = () => Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / total()));

  // capítulos clicáveis: rolagem suave até o início de cada texto
  steps.forEach((el, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Ir para ' + (el.querySelector('small')?.textContent || 'trecho ' + (i + 1)));
    b.onclick = () => scrollTo({ top: sec.offsetTop + (+el.dataset.in + 0.02) * total(), behavior: 'smooth' });
    nav.appendChild(b);
  });
  const dots = [...nav.children];

  function tick() {
    target = progress();
    current += (target - current) * 0.12;            // suavização (lerp) — maior = mais seco
    if (Math.abs(target - current) < 0.0005) current = target;

    if (dur && !video.seeking) {                      // nunca empilhar seeks
      const t = current * (dur - 0.04);
      if (Math.abs(video.currentTime - t) > 0.008) video.currentTime = t;
    }
    if (target !== lastP) {
      lastP = target;
      steps.forEach((el, i) => {
        const on = target >= +el.dataset.in && target < +el.dataset.out;
        el.classList.toggle('on', on);
        dots[i].classList.toggle('on', on);
      });
      bar.style.transform = (mobile ? 'scaleX(' : 'scaleY(') + target + ')';
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
</script>
</body>
</html>
```

## 3. Variante B — frames WebP em canvas (arquivo completo)

Carrega o 1º frame, depois a cada 16, 8, 4, 2, 1 (a página já rola com frames "salteados" enquanto o resto chega) e desenha o frame carregado mais próximo com `object-fit: cover`.

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Tour em frames</title>
<style>
  :root{--bg:#0b0b0c;--fg:#f4f1ea;--accent:#c9a45c;--ease:cubic-bezier(.22,1,.36,1)}
  *{box-sizing:border-box;margin:0}
  html,body{background:var(--bg);color:var(--fg);font-family:system-ui,sans-serif;overflow-x:clip}
  .cine{position:relative;height:var(--h,700vh)}
  .cine__sticky{position:sticky;top:0;height:100svh;overflow:hidden}
  .cine__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;background:#000 center/cover no-repeat}
  .cine__sticky::after{content:"";position:absolute;inset:0;pointer-events:none;
    background:linear-gradient(90deg,rgba(0,0,0,.72),rgba(0,0,0,0) 60%)}
  .cine__step{position:absolute;z-index:2;left:clamp(16px,6vw,96px);bottom:clamp(96px,16vh,180px);
    max-width:min(520px,calc(100vw - 32px));opacity:0;transform:translateY(24px);transition:opacity .7s var(--ease),transform .7s var(--ease)}
  .cine__step.on{opacity:1;transform:none}
  .cine__step h1,.cine__step h2{font-size:clamp(32px,5vw,64px);line-height:1.02;font-weight:500}
  @media (max-width:768px){.cine__sticky::after{background:linear-gradient(0deg,rgba(0,0,0,.8),rgba(0,0,0,0) 60%)}.cine__step{bottom:72px}}
  .depois{min-height:100vh;padding:120px 16px}
</style>
</head>
<body>
<section class="cine" style="--h:700vh">
  <div class="cine__sticky">
    <canvas class="cine__canvas" aria-hidden="true"
      data-dir-desktop="midia/frames/1440" data-dir-mobile="midia/frames/768"></canvas>
    <div class="cine__step" data-in="0" data-out=".2"><h1>Uma casa desenhada para a luz</h1></div>
    <div class="cine__step" data-in=".3" data-out=".55"><h2>Pé-direito duplo</h2></div>
    <div class="cine__step" data-in=".65" data-out="1.01"><h2>Visite pessoalmente</h2></div>
  </div>
</section>
<section class="depois"><h2>Resto da página</h2></section>

<script>
(async () => {
  const sec = document.querySelector('.cine');
  const canvas = sec.querySelector('.cine__canvas');
  const ctx = canvas.getContext('2d');
  const steps = [...sec.querySelectorAll('.cine__step')];
  const mobile = matchMedia('(max-width: 768px)').matches;
  const dir = mobile ? canvas.dataset.dirMobile : canvas.dataset.dirDesktop;
  // manifest.json = {"count":120,"pad":3}  (gerado junto com os frames)
  const { count: N, pad = 3 } = await fetch(dir + '/manifest.json').then(r => r.json());
  const url = i => `${dir}/f_${String(i + 1).padStart(pad, '0')}.webp`;
  const frames = new Array(N);

  // ordem progressiva (como o pear.no): 1º frame, depois a cada 16, 8, 4, 2, 1
  const order = [0]; const seen = new Set(order);
  for (let s = 16; s >= 1; s /= 2) for (let i = 0; i < N; i += s) if (!seen.has(i)) { seen.add(i); order.push(i); }
  let q = 0;
  const loadNext = () => {
    if (q >= order.length) return;
    const i = order[q++], img = new Image();
    img.decoding = 'async'; img.src = url(i);
    img.decode().then(() => { frames[i] = img; if (i === 0) draw(0, true); }).catch(() => {}).finally(loadNext);
  };
  for (let k = 0; k < 6; k++) loadNext();          // 6 downloads em paralelo

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    lastDrawn = -1;
  }
  let lastDrawn = -1, cur = 0;
  function draw(idx, force) {
    // usa o frame carregado mais próximo enquanto os demais chegam
    let img = frames[idx];
    for (let d = 1; !img && d < N; d++) img = frames[idx - d] || frames[idx + d];
    if (!img || (!force && img === lastDrawn)) return;
    lastDrawn = img;
    const cw = canvas.width, ch = canvas.height, s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const w = img.naturalWidth * s, h = img.naturalHeight * s;
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);   // object-fit: cover
  }
  addEventListener('resize', () => { resize(); draw(Math.round(cur * (N - 1)), true); });
  resize();

  const total = () => sec.offsetHeight - innerHeight;
  const progress = () => Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / total()));

  function tick() {
    const target = progress();
    cur = reduce ? target : cur + (target - cur) * 0.15;
    draw(Math.round(cur * (N - 1)));
    steps.forEach(el => el.classList.toggle('on', target >= +el.dataset.in && target < +el.dataset.out));
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
</script>
</body>
</html>
```

## 4. Alternativa GSAP ScrollTrigger (versão fixada)

Útil quando a página já usa GSAP ou precisa de timelines complexas (textos com split, parallax extra). Mesmo HTML da variante A (trocar o `<script>`):

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script>
gsap.registerPlugin(ScrollTrigger);
const video = document.querySelector('.cine__media');
video.src = 'midia/tour-1920.mp4'; video.load();
video.addEventListener('loadedmetadata', () => {
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '.cine', start: 'top top', end: 'bottom bottom', scrub: 0.6 } // scrub numérico = suavização
  });
  tl.to(video, { currentTime: video.duration - 0.04, duration: 1 }, 0);
  // textos: posição na timeline = progresso (0–1)
  document.querySelectorAll('.cine__step').forEach(el => {
    const a = +el.dataset.in, b = +el.dataset.out;
    if (a <= 0) gsap.set(el, { opacity: 1, y: 0 });              // 1º texto já visível no topo
    else tl.to(el, { opacity: 1, y: 0, duration: 0.04 }, a);
    if (b < 1) tl.to(el, { opacity: 0, y: -16, duration: 0.04 }, Math.max(a + 0.05, b - 0.04));
  });
});
</script>
```
Com GSAP não usar `position: sticky` + `pin: true` juntos: ou sticky (como aqui, `end: 'bottom bottom'`), ou `pin: '.cine__sticky'` numa seção de altura normal com `end: '+=600%'`. Remover `transition` do CSS dos `.cine__step` (o GSAP anima).

## 5. Checklist técnico da seção cine
- [ ] Vídeo `muted playsinline`, sem `autoplay`/`loop` (o scrub controla), `aria-hidden`.
- [ ] Arquivo por dispositivo (`matchMedia`), WebM com fallback MP4, poster WebP pré-carregado.
- [ ] `prefers-reduced-motion` → estático (poster + textos empilhados).
- [ ] Texto sobre gradiente escuro, contraste AA; H1 no 1º passo (SEO).
- [ ] Capítulos clicáveis ≥ 44px; barra de progresso (lateral desktop, topo mobile).
- [ ] `overflow-x: clip` no html/body; testar 1440/390/360 rolando 0→100→0.
- [ ] Rolagem rápida não mostra tela preta (se mostrar: GOP menor ou variante B).
