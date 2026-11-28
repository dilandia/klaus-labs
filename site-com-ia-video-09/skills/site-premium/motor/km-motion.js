/*!
 * KM Motion — motor de movimento por rolagem da Klaus Agência (sem dependências, ~9 KB).
 * Efeitos declarados no HTML com atributos data-km-*. Respeita prefers-reduced-motion.
 * Sem JS a página continua legível (os estados escondidos só valem com html.km-on).
 * Documentação: ../references/motor-km.md
 */
(function () {
  "use strict";
  var d = document, html = d.documentElement, W = window;
  var calmo = W.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ponteiroFino = W.matchMedia("(pointer: fine)").matches;
  html.classList.add(calmo ? "km-calmo" : "km-on");

  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var mix = function (a, b, t) { return a + (b - a) * t; };
  var par = function (txt, a, b) {
    if (txt == null || txt === "") return [a, b];
    var p = String(txt).split(","), x = parseFloat(p[0]), y = p.length > 1 ? parseFloat(p[1]) : x;
    return [isNaN(x) ? a : x, isNaN(y) ? b : y];
  };
  var fmt = function (v, casas) {
    return v.toLocaleString(html.lang || "pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
  };
  var ouvintes = [];                       // KM.on(cena, fn(progresso))

  /* ---------- 1. Revelações: data-km="fade|up|down|left|right|scale|blur|mask|words|lines|count" ---------- */
  function prepararPalavras(el) {
    var txt = el.textContent.trim();
    el.setAttribute("aria-label", txt);
    el.textContent = "";
    txt.split(/\s+/).forEach(function (w, i) {
      var s = d.createElement("span"); s.className = "km-w"; s.setAttribute("aria-hidden", "true");
      var inner = d.createElement("span"); inner.textContent = w; inner.style.transitionDelay = (i * (+el.dataset.kmStagger || 60)) + "ms";
      s.appendChild(inner); el.appendChild(s); el.appendChild(d.createTextNode(" "));
    });
  }
  function contar(el) {
    var fim = parseFloat(el.dataset.kmTo || "0"), ini = parseFloat(el.dataset.kmFrom || "0");
    var casas = parseInt(el.dataset.kmDecimals || "0", 10), dur = +el.dataset.kmDur || 1600;
    var pre = el.dataset.kmPrefix || "", suf = el.dataset.kmSuffix || "", t0 = null;
    var final = pre + fmt(fim, casas) + suf;
    if (calmo) { el.textContent = final; return; }
    (function q(t) {
      if (t0 === null) t0 = t;
      var p = clamp((t - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 4);
      el.textContent = p < 1 ? pre + fmt(mix(ini, fim, e), casas) + suf : final;
      if (p < 1) requestAnimationFrame(q);
    })(performance.now());
  }
  function armarRevelacoes() {
    var alvos = d.querySelectorAll("[data-km]");
    var io = calmo ? null : new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        e.target.classList.add("km-in");
        if (e.target.dataset.km === "count") contar(e.target);
      });
    }, { threshold: 0.2, rootMargin: "0px 0px -6% 0px" });
    alvos.forEach(function (el) {
      var tipo = el.dataset.km;
      if (["track", "scrub", "progress"].indexOf(tipo) > -1) return;   // controlados pela cena
      if (tipo === "words") prepararPalavras(el);
      if (el.dataset.kmDelay) el.style.transitionDelay = el.dataset.kmDelay + "ms";
      if (el.dataset.kmDur && tipo !== "count") el.style.transitionDuration = el.dataset.kmDur + "ms";
      if (calmo) { el.classList.add("km-in"); if (tipo === "count") contar(el); }
      else io.observe(el);
    });
  }

  /* ---------- 2. Cenas presas: <section data-km-scene data-km-length="3"><div class="km-stage">… ---------- */
  var cenas = [];
  function armarCenas() {
    d.querySelectorAll("[data-km-scene]").forEach(function (sec) {
      var cena = { sec: sec, alvo: 0, atual: 0, visivel: false, atores: [], steps: +sec.dataset.kmSteps || 0 };
      if (!calmo) sec.style.height = ((+sec.dataset.kmLength || 3) * 100) + "svh";
      sec.querySelectorAll("[data-km-x],[data-km-y],[data-km-scale],[data-km-rotate],[data-km-opacity],[data-km-clip]").forEach(function (el) {
        cena.atores.push({
          el: el, faixa: par(el.dataset.kmRange, 0, 1),
          x: el.dataset.kmX != null ? par(el.dataset.kmX, 0, 0) : null,
          y: el.dataset.kmY != null ? par(el.dataset.kmY, 0, 0) : null,
          s: el.dataset.kmScale != null ? par(el.dataset.kmScale, 1, 1) : null,
          r: el.dataset.kmRotate != null ? par(el.dataset.kmRotate, 0, 0) : null,
          o: el.dataset.kmOpacity != null ? par(el.dataset.kmOpacity, 1, 1) : null,
          c: el.dataset.kmClip != null ? par(el.dataset.kmClip, 100, 0) : null   // % escondido (inset de baixo)
        });
      });
      cena.track = sec.querySelector('[data-km="track"]');
      cena.barra = sec.querySelector('[data-km="progress"]');
      cena.video = sec.querySelector('video[data-km="scrub"]');
      if (cena.video) { cena.video.muted = true; cena.video.playsInline = true; cena.video.pause(); cena.video.addEventListener("loadedmetadata", function () { pedir(); }); }
      if (calmo && cena.steps) sec.setAttribute("data-step", "all");
      cenas.push(cena);
    });
    if (calmo || !cenas.length) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { cenas.forEach(function (c) { if (c.sec === e.target) c.visivel = e.isIntersecting; }); });
      pedir();
    }, { rootMargin: "20% 0px 20% 0px" });
    cenas.forEach(function (c) { io.observe(c.sec); });
  }
  function medir(c) {
    var r = c.sec.getBoundingClientRect(), curso = c.sec.offsetHeight - innerHeight;
    c.alvo = curso > 0 ? clamp(-r.top / curso, 0, 1) : 0;
  }
  function aplicar(c, p) {
    c.sec.style.setProperty("--km-p", p.toFixed(4));
    c.atores.forEach(function (a) {
      var f = a.faixa, q = p <= f[0] ? 0 : p >= f[1] ? 1 : (p - f[0]) / (f[1] - f[0]);
      var t = "";
      if (a.x) t += "translateX(" + mix(a.x[0], a.x[1], q).toFixed(1) + "px) ";
      if (a.y) t += "translateY(" + mix(a.y[0], a.y[1], q).toFixed(1) + "px) ";
      if (a.s) t += "scale(" + mix(a.s[0], a.s[1], q).toFixed(4) + ") ";
      if (a.r) t += "rotate(" + mix(a.r[0], a.r[1], q).toFixed(2) + "deg) ";
      if (t) a.el.style.setProperty("--km-t", t.trim());
      if (a.o) a.el.style.opacity = mix(a.o[0], a.o[1], q).toFixed(3);
      if (a.c) a.el.style.clipPath = "inset(0 0 " + mix(a.c[0], a.c[1], q).toFixed(2) + "% 0)";
    });
    if (c.track) {
      var alc = c.track.scrollWidth - c.track.parentElement.clientWidth;
      if (alc > 0) c.track.style.transform = "translate3d(" + (-p * alc).toFixed(1) + "px,0,0)";
    }
    if (c.barra) c.barra.style.transform = "scaleX(" + p.toFixed(4) + ")";
    if (c.video && c.video.duration) {
      var alvoT = p * (c.video.duration - 0.05);
      if (Math.abs(c.video.currentTime - alvoT) > 0.02) c.video.currentTime = alvoT;
    }
    if (c.steps) {
      var n = String(clamp(Math.floor(p * c.steps) + 1, 1, c.steps));
      if (c.sec.getAttribute("data-step") !== n) c.sec.setAttribute("data-step", n);
    }
    ouvintes.forEach(function (o) { if (o.sec === c.sec) o.fn(p); });
  }

  /* ---------- 3. Fundo que muda: data-km-bg="#111" data-km-ink="#eee" ---------- */
  function armarFundos() {
    var secs = d.querySelectorAll("[data-km-bg]");
    if (!secs.length) return;
    html.classList.add("km-bg-on");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        html.style.setProperty("--km-bg", e.target.dataset.kmBg);
        if (e.target.dataset.kmInk) html.style.setProperty("--km-ink", e.target.dataset.kmInk);
      });
    }, { rootMargin: "-48% 0px -48% 0px" });
    secs.forEach(function (s) { io.observe(s); });
  }

  /* ---------- 4. Paralaxe e ponteiro (compõem com a cena: variáveis separadas) ---------- */
  var paralaxes = [], magneticos = [], seguidores = [];
  function armarProfundidade() {
    if (calmo) return;
    d.querySelectorAll("[data-km-parallax]").forEach(function (el) { paralaxes.push({ el: el, f: +el.dataset.kmParallax || 0.15 }); });
    if (!ponteiroFino) return;
    seguidores = [].slice.call(d.querySelectorAll("[data-km-mouse]"));
    magneticos = [].slice.call(d.querySelectorAll("[data-km-magnet]"));
    if (seguidores.length) W.addEventListener("pointermove", function (e) {
      var nx = e.clientX / innerWidth * 2 - 1, ny = e.clientY / innerHeight * 2 - 1;
      seguidores.forEach(function (el) {
        var f = +el.dataset.kmMouse || 10;
        el.style.setProperty("--km-m", "translate(" + (nx * f).toFixed(1) + "px," + (ny * f).toFixed(1) + "px)");
      });
    }, { passive: true });
    magneticos.forEach(function (el) {
      var f = +el.dataset.kmMagnet || 0.3;
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--km-m", "translate(" + ((e.clientX - r.left - r.width / 2) * f).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * f).toFixed(1) + "px)");
      });
      el.addEventListener("pointerleave", function () { el.style.setProperty("--km-m", "translate(0,0)"); });
    });
  }
  function aplicarParalaxes() {
    var meio = innerHeight / 2;
    paralaxes.forEach(function (p) {
      var r = p.el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      p.el.style.setProperty("--km-pl", "translateY(" + ((r.top + r.height / 2 - meio) * -p.f).toFixed(1) + "px)");
    });
  }

  /* ---------- laço: só roda enquanto há movimento (suavização por lerp) ---------- */
  var rodando = false, SUAVE = 0.16;
  function quadro() {
    var mexendo = false;
    cenas.forEach(function (c) {
      if (!c.visivel) return;
      medir(c);
      var dif = c.alvo - c.atual;
      c.atual = Math.abs(dif) < 0.0005 ? c.alvo : c.atual + dif * SUAVE;
      if (c.atual !== c.alvo) mexendo = true;
      aplicar(c, c.atual);
    });
    aplicarParalaxes();
    if (mexendo) requestAnimationFrame(quadro); else rodando = false;
  }
  function pedir() { if (!rodando) { rodando = true; requestAnimationFrame(quadro); } }

  function iniciar() {
    armarRevelacoes(); armarCenas(); armarFundos(); armarProfundidade();
    if (!calmo) {
      W.addEventListener("scroll", pedir, { passive: true });
      W.addEventListener("resize", pedir);
      pedir();
    }
    html.classList.add("km-pronto");
  }

  /* API para o movimento-assinatura da página */
  W.KM = {
    calmo: calmo,
    on: function (secao, fn) { if (typeof secao === "string") secao = d.querySelector(secao); if (secao) ouvintes.push({ sec: secao, fn: fn }); },
    progresso: function (secao) { if (typeof secao === "string") secao = d.querySelector(secao); return secao ? parseFloat(getComputedStyle(secao).getPropertyValue("--km-p")) || 0 : 0; }
  };
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
