# Técnicas do site PREMIUM (código que funcionou em produção — KLAUS 02/10/2026)

Implementação completa de referência: `../exemplo-klaus/index.html`. Copie os blocos; não reinvente.

## 1. Peça de movimento: vídeo com fundo branco composto sobre o site (multiply)
Ideia: gerar o vídeo com fundo #FFFFFF puro e desenhá-lo num `<canvas>` que cobre a LARGURA DA PÁGINA com `mix-blend-mode:multiply` — o branco some e só o objeto (fita, produto, logo) aparece, passando por cima do card e das margens brancas. O vídeo é desenhado sempre do tamanho da página (ou maior), então o objeto entra e sai de FORA da tela, sem emenda.

HTML:
```html
<div class="kfx" id="kfx" aria-hidden="true">
  <div class="kfx-card"><div class="chips">…balões…</div></div>
  <canvas id="kfxCanvas"></canvas>
  <video id="kfxVid" muted playsinline loop preload="auto"></video>
</div>
```
CSS essencial:
```css
.kfx{position:relative;display:flex;justify-content:center;padding:clamp(28px,5vh,56px) 0}
.kfx-card{position:relative;width:min(calc(100% - 2*var(--side)),1320px);height:clamp(340px,46vw,860px);border-radius:14px;background:radial-gradient(120% 120% at 30% 20%,#f1ece4 0%,#e6ddd1 55%,#d9cdbf 100%)}
.kfx canvas{position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:multiply;pointer-events:none;z-index:2}
.kfx video{position:absolute;width:2px;height:2px;opacity:0;pointer-events:none}   /* NUNCA display:none (iOS não toca) */
@media(max-width:900px){.kfx-card{height:auto;aspect-ratio:3/4;max-height:72vh}}
```
JS (produção, com balões aleatórios sem sobreposição). Ajuste `.5375` (centro X do objeto no quadro) e `1.19`/`1.6` (tamanho do objeto vs card) medindo o SEU quadro final:
```js
  // cena da fita: vídeo em loop (entra pela esquerda, forma o K, sai pela direita) desenhado no canvas
  (function(){
    const sec = $('#kfx'), cv = $('#kfxCanvas'), cx = cv.getContext('2d'), vid = $('#kfxVid');
    const chips = [...document.querySelectorAll('#kfx .chip')], card = $('#kfx .kfx-card'), boxChips = $('#kfx .chips');
    const mob = innerWidth < 900;
    vid.src = 'assets/kfx/fita3-' + (mob ? 'm' : 'd') + '.mp4';
    let W = 0, H = 0, CX = 0, CY = 0, CW = 0, CH = 0, vivo = false;
    const tam = () => { const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); const pr = cv.getBoundingClientRect(), cr = card.getBoundingClientRect(); CX = cr.left - pr.left; CY = cr.top - pr.top; CW = cr.width; CH = cr.height; desenha(); };
    function desenha() {
      cx.fillStyle = '#fff'; cx.fillRect(0, 0, W, H);
      if (vid.readyState < 2) return;
      const vw = vid.videoWidth, vh = vid.videoHeight, r = vw / vh;
      // K (~69% da altura e ~31% da largura do quadro; centro em x=.5375) com ~82% da altura do quadrado
      let dh = Math.min(CH * 1.19, CW * 1.6), dw = dh * r;
      // o quadro do vídeo cobre a página de borda a borda: a fita nasce e some FORA da tela
      if (dw < W + 2) { dw = W + 2; dh = dw / r; }
      const kx = CX + CW / 2;
      const x0 = Math.min(0, Math.max(W - dw, kx - .5375 * dw)), y0 = CY + CH / 2 - .5 * dh;
      cx.drawImage(vid, x0, y0, dw, dh);
    }
    const loop = () => { if (!vivo) return; if (vid.paused && !document.hidden) vid.play().catch(() => {}); desenha(); requestAnimationFrame(loop); };
    document.addEventListener('visibilitychange', () => { if (!document.hidden && vivo) { vid.play().catch(() => {}); requestAnimationFrame(loop); } });
    new IntersectionObserver((es) => es.forEach(e => {
      vivo = e.isIntersecting;
      if (vivo) { vid.play().catch(() => {}); requestAnimationFrame(loop); } else vid.pause();
    }), {threshold: .05}).observe(sec);
    vid.addEventListener('loadeddata', desenha);
    addEventListener('resize', tam); tam();

    // balões: A = organizados (padrão) · B = aleatórios (?baloes=b)
    const modoB = !/[?&]baloes=a/.test(location.search);
    if (!modoB) {
      new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect();
        chips.forEach((c, i) => setTimeout(() => c.classList.add('on'), 250 + i * 180)); }), {threshold: .3}).observe(sec);
    } else {
      boxChips.classList.add('rand');
      const visiveis = chips.filter(c => getComputedStyle(c).display !== 'none');
      const ocupados = new Map();
      const sorteia = (c) => {
        const bw = card.clientWidth, bh = card.clientHeight, cw = c.offsetWidth + 14, ch = c.offsetHeight + 12;
        ocupados.delete(c);
        for (let t = 0; t < 60; t++) {
          const x = 8 + Math.random() * Math.max(1, bw - cw - 16), y = 8 + Math.random() * Math.max(1, bh - ch - 16);
          const cxp = (x + cw / 2) / bw, cyp = (y + ch / 2) / bh;
          if (cxp > .3 && cxp < .7 && cyp > .1 && cyp < .9) continue; // miolo do K
          let bate = false;
          for (const r of ocupados.values()) if (x < r.x + r.w && x + cw > r.x && y < r.y + r.h && y + ch > r.y) { bate = true; break; }
          if (bate) continue;
          ocupados.set(c, {x, y, w: cw, h: ch});
          c.style.left = (x / bw * 100) + '%'; c.style.top = (y / bh * 100) + '%'; c.style.right = 'auto'; c.style.bottom = 'auto';
          return true;
        }
        return false;
      };
      const ciclo = (c) => {
        if (!sorteia(c)) { setTimeout(() => ciclo(c), 900); return; } // sem lugar livre: tenta de novo depois
        c.classList.add('on');
        setTimeout(() => { c.classList.remove('on'); setTimeout(() => { ocupados.delete(c); setTimeout(() => ciclo(c), 300 + Math.random() * 1400); }, 700); }, 2600 + Math.random() * 3200);
      };
      new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.disconnect();
        visiveis.forEach((c, i) => setTimeout(() => ciclo(c), i * 450 + Math.random() * 600)); }), {threshold: .3}).observe(sec);
    }
  })();```
Por que assim:
- `requestAnimationFrame` só roda com a seção visível (IntersectionObserver) → não pesa.
- `visibilitychange` + checagem `vid.paused` retomam o vídeo (o Chrome pausa vídeo mudo em aba de fundo).
- 🔴 VERSÃO APROVADA (02/10): card baixo `aspect-ratio:16/8.4;max-height:78vh` (o card alto `46vw` foi REPROVADO: "muito grande e muito quadrado") + vídeo no tamanho do card (`dh=min(CH*1.19, CW*1.25)`) + 1ª/última coluna esticadas até as bordas da página. O código exato está em `../exemplo-klaus/index.html` — prefira ele ao bloco acima.
- Alternativa (só se a peça precisar cobrir a página sem esticar): vídeo com largura ≥ página; mas exige card mais alto — confirmar com o usuário.

### Variante: controlado pela rolagem
Mesmo canvas, mas quadros WebP pré-extraídos + seção `position:sticky` 260–320vh (ver skill `site-cinematico`). Na home da Klaus, preferimos o LOOP automático na home KLAUS — ofereça os dois só se fizer sentido.

## 2. Gerar a peça na Higgsfield (MCP)
1. Hospedar referências (logo, branco 1920x1080, último quadro) em URL pública da prévia → `media_import_url` (o CLI `higgsfield` pode estar sem login; o MCP funciona).
2. Quadro final: `generate_image_batch` com `gpt_image_2_5`, `quality:high`, `resolution:2k`, `aspect_ratio:16:9`, `image_references` = logo. Prompt: material (ex. "glossy crimson satin ribbon"), forma EXATA do elemento do logo, "pure solid white background (#FFFFFF), seamless, no floor line, very soft subtle shadow". 2 variações (uma com "cauda" saindo pela borda = continuidade).
3. Entrada: `generate_video_batch` `seedance_2_0`, `resolution:1080p`, `mode:std`, `bitrate_mode:high`, `duration:6`, `generate_audio:false`, medias `start_image`=branco, `end_image`=quadro final. Prompt: "Static locked-off camera… pure seamless white background the whole time… enters from the far left edge… folds into the shape shown in the final frame… no cuts".
4. 🔴 Se voltar "Preset X was recommended instead of submitting a job" → reenviar com `declined_preset_id`.
5. Saída: start_image = último quadro (`ffmpeg -sseof -0.05 -i entrada.mp4 -frames:v 1 -update 1 ultimo.png`), end_image = branco; física de objeto ÚNICO (puxado ao longo do comprimento, sem nós/anéis). Gerar seedance + kling3_0 e escolher.
6. Conferir quadro a quadro (tira com ffmpeg `fps=2,tile=5x3`) ANTES de publicar.
7. Montar loop e limpar o branco:
```bash
F="curves=all='0/0 0.86/0.92 0.93/1 1/1'"
ffmpeg -i entrada.mp4 -i saida.mp4 -filter_complex "[0:v]fps=30,format=yuv420p,tpad=stop_mode=clone:stop_duration=0.6[a];[1:v]fps=30,format=yuv420p,tpad=stop_mode=clone:stop_duration=0.5[b];[a][b]concat=n=2:v=1:a=0,$F[v]" -map "[v]" -an -c:v libx264 -crf 14 master.mp4
ffmpeg -i master.mp4 -vf scale=1600:-2:flags=lanczos -an -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -movflags +faststart assets/kfx/peca-d.mp4
ffmpeg -i master.mp4 -vf scale=1100:-2:flags=lanczos -an -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -movflags +faststart assets/kfx/peca-m.mp4
```
Conferir canto = 255,255,255 (`ffmpeg -ss 7 -i peca-d.mp4 -frames:v 1 -vf crop=8:8:0:0,scale=1:1 -f rawvideo -pix_fmt rgb24 - | od -An -tu1`).

## 3. Componentes do kit (copiar de `exemplo-klaus/index.html`)
| Componente | Classe/ID | Nota |
|---|---|---|
| Selo circular girando | `.badge` (SVG textPath + `.seta` chevron) | 18s linear; versão clara `.badge.lt` |
| Hero com linhas subindo | `.hero h1 .ln>span` | `.ln{padding-bottom:.16em;margin-bottom:-.12em}` senão corta g/q/p |
| Celular com reel | `.mini` + `<video data-src>` | dimensionar pela ALTURA (`height:86%;width:auto;aspect-ratio:9/19`); vídeo só carrega visível |
| Navegador com prints rolando | `.brw .bar .vp .strip` | prints full-page recortados ~1900px → WebP 900; `@keyframes rola` 50s; imagens duplicadas |
| Card escuro com marca d'água | `.wm::before` | ladrilho PNG do logo monocromático branco, opacity .07, rotate(-14deg), anima background-position |
| Acordeão colunas verticais | `#acc .col` / `.vlab` (writing-mode) | hover/focus/click; vira sanfona ≤900px |
| Painéis tech escuros | `.pn` chat `.msg`, KPIs `.kp`, agente `.steps` | painel de KPIs SEMPRE com "ilustrativo" |
| Marquee texto vazado | `.row .tr` + `-webkit-text-stroke` | `align-items:center` no trilho (senão o ponto sobe) |
| Menu tela cheia | `.mn` (clip-path) | logo troca para a versão branca (2 `<img>`), não usar filter |
| Pílula flutuante | `.pill` | some ao chegar no contato |
| Cursor "Ver case" | `.cur` + `[data-cur]` | só `pointer:fine` |
| Números | `.nums b` + `[data-count]` | 🔴 legenda com `.nums>div>span` (span genérico pega o contador e "encavala") |

## 4. Mídia do cliente
- Reels → `instagram-publico/scripts/video-site.sh` (4–6s, 540–720px, mudo, poster). Clarear vídeo escuro: `eq=gamma=1.38:brightness=0.05:contrast=1.04:saturation=1.08`.
- Prints de sites: navegador `{"screenshot":"x.png","full":true}` após rolar até o fim (lazy load) e voltar ao topo.

## 5. Armadilhas (custaram tempo)
- `String.replace(a, b)` com `$$` no texto de b vira `$` → use `split(a).join(b)` ou slice/indexOf ao gerar código por script.
- Captura do claude-in-chrome muda a altura da janela → seções em `vh` deslocam; posicione depois de uma captura ou teste em iframe fixo 390px.
- Aba de teste em segundo plano pausa vídeo/rAF — teste com `currentTime` + evento `seeked` + redesenho, ou confira o arquivo com ffmpeg.
- iPhone: `-webkit-text-size-adjust:100%` sempre; `zoom: calc(100vw/1300px)` NÃO funciona no Safari (use transform scale + margens negativas).
