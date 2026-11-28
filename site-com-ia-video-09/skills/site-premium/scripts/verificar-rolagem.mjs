#!/usr/bin/env node
/**
 * verificar-rolagem.mjs — Klaus Agência
 * Rola a página como um visitante e fotografa cada passo (desktop 1440x900, celular 390x844 e 360x800),
 * mais a página inteira com movimento reduzido. Mede automaticamente:
 *   - TRECHO MORTO: dois passos seguidos quase iguais (rolagem sem recompensa)
 *   - rolagem lateral (scrollWidth > largura), erros de console/página, imagens quebradas
 * Saída: <saida>/RELATORIO.md + PNGs. LEIA as imagens depois: contraste, cortes, ritmo do pico.
 *
 * Uso:  node verificar-rolagem.mjs <url> [--saida pasta] [--passo 0.6] [--so desktop|celular]
 * Precisa: playwright ou playwright-core (npm i -D playwright-core) e um Chrome/Edge/Chromium.
 *          Caminho do navegador opcional em CHROME_PATH.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";

const a = process.argv.slice(2);
const url = a.find((x) => !x.startsWith("--")) || "http://localhost:8765/";
const opt = (n, p) => { const i = a.indexOf("--" + n); return i > -1 && a[i + 1] ? a[i + 1] : p; };
const saida = opt("saida", "verificacao-rolagem");
const passoTela = parseFloat(opt("passo", "0.6"));          // 60% da tela por passo
const so = opt("so", "");

async function carregarPlaywright() {
  for (const nome of ["playwright", "playwright-core"]) {
    try { return (await import(nome)).chromium; } catch {}
  }
  try {   // global (ex.: dentro do @playwright/mcp)
    const raiz = execSync("npm root -g").toString().trim();
    for (const p of [join(raiz, "playwright-core"), join(raiz, "playwright"), join(raiz, "@playwright", "mcp", "node_modules", "playwright-core")]) {
      if (existsSync(p)) return createRequire(import.meta.url)(p).chromium;
    }
  } catch {}
  console.error("Instale o playwright-core: npm i -D playwright-core"); process.exit(1);
}
function acharNavegador() {
  const c = [process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].filter(Boolean);
  const achado = c.find((p) => existsSync(p));
  if (achado) return achado;
  const ms = process.env.LOCALAPPDATA ? join(process.env.LOCALAPPDATA, "ms-playwright") : join(process.env.HOME || "", ".cache", "ms-playwright");
  if (existsSync(ms)) {
    const dir = readdirSync(ms).filter((d) => /^chromium-\d+$/.test(d)).sort().pop();
    if (dir) for (const sub of ["chrome-win64/chrome.exe", "chrome-win/chrome.exe", "chrome-linux64/chrome", "chrome-linux/chrome"]) {
      if (existsSync(join(ms, dir, sub))) return join(ms, dir, sub);
    }
  }
  return undefined; // deixa o playwright tentar o navegador dele
}

const chromium = await carregarPlaywright();
const nav = await chromium.launch({ executablePath: acharNavegador(), headless: true });
const problemas = [], cobertura = [], mortos = [];

// compara dois PNGs pela imagem reduzida (32x18 em tons de cinza) dentro da página
async function assinatura(pg) {
  return pg.evaluate(async (b64) => {
    const img = new Image(); img.src = "data:image/png;base64," + b64; await img.decode();
    const c = document.createElement("canvas"); c.width = 32; c.height = 18;
    const x = c.getContext("2d"); x.drawImage(img, 0, 0, 32, 18);
    const d = x.getImageData(0, 0, 32, 18).data, out = [];
    for (let i = 0; i < d.length; i += 4) out.push((d[i] + d[i + 1] + d[i + 2]) / 3);
    return out;
  }, (await pg.screenshot()).toString("base64"));
}
const diferenca = (s1, s2) => s1.reduce((t, v, i) => t + Math.abs(v - s2[i]), 0) / s1.length / 255;

async function rodar(nome, w, h, reduzido) {
  const ctx = await nav.newContext({ viewport: { width: w, height: h }, reducedMotion: reduzido ? "reduce" : "no-preference" });
  const pg = await ctx.newPage();
  pg.on("console", (m) => { const u = (m.location() || {}).url || ""; if (m.type() === "error" && !/favicon/.test(u + m.text())) problemas.push(`[${nome}] console: ${m.text()} ${u}`.trim()); });
  pg.on("pageerror", (e) => problemas.push(`[${nome}] erro JS: ${e.message}`));
  await pg.goto(url, { waitUntil: "networkidle", timeout: 45000 });
  await pg.waitForTimeout(800);
  const dir = join(saida, nome); await mkdir(dir, { recursive: true });

  const lateral = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (lateral > 1) problemas.push(`[${nome}] rolagem lateral: ${lateral}px a mais que a tela`);

  if (reduzido) {
    await pg.screenshot({ path: join(dir, "pagina-inteira.png"), fullPage: true });
    cobertura.push(`${nome}: página inteira com movimento reduzido`);
    await ctx.close(); return;
  }
  const total = await pg.evaluate(() => document.documentElement.scrollHeight);
  const passo = Math.round(h * passoTela), n = Math.max(1, Math.ceil((total - h) / passo) + 1);
  let anterior = null, seguidos = 0;
  for (let i = 0; i < n; i++) {
    await pg.evaluate((y) => window.scrollTo(0, y), i * passo);
    await pg.waitForTimeout(900);   // deixa a suavização e as revelações assentarem
    const nomeArq = `passo-${String(i + 1).padStart(2, "0")}.png`;
    await pg.screenshot({ path: join(dir, nomeArq) });
    const ass = await assinatura(pg);
    if (anterior) {
      const dif = diferenca(anterior, ass);
      if (dif < 0.012) { seguidos++; if (seguidos >= 1) mortos.push(`[${nome}] ${nomeArq} quase igual ao anterior (diferença ${(dif * 100).toFixed(1)}%)`); }
      else seguidos = 0;
    }
    anterior = ass;
  }
  const quebradas = await pg.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src));
  quebradas.forEach((s) => problemas.push(`[${nome}] imagem quebrada: ${s}`));
  cobertura.push(`${nome}: ${n} passos de ${Math.round(passoTela * 100)}% da tela (${w}x${h}), página com ${total}px`);
  await ctx.close();
}

try {
  if (!so || so === "desktop") await rodar("desktop", 1440, 900, false);
  if (!so || so === "celular") { await rodar("celular-390", 390, 844, false); await rodar("celular-360", 360, 800, false); }
  if (!so) await rodar("reduzido", 1440, 900, true);
} finally { await nav.close(); }

const rel = [
  "# Verificação de rolagem", "", `URL: ${url}`, `Data: ${new Date().toLocaleString("pt-BR")}`, "",
  "## Cobertura", ...cobertura.map((c) => "- " + c), "",
  "## Erros (corrigir antes de entregar)", ...(problemas.length ? problemas.map((p) => "- " + p) : ["- nenhum"]), "",
  "## Trechos mortos (rolagem sem recompensa)", ...(mortos.length ? mortos.map((p) => "- " + p) : ["- nenhum detectado"]),
  "", "Trecho morto dentro de cena presa pode ser proposital (pausa para leitura). Fora disso: encurte a cena ou faça algo acontecer.", "",
  "## Agora LEIA os prints, em ordem", "- Contraste de todo texto no fundo daquele momento (fundo que muda e vídeo mudam o jogo)",
  "- Nada cortado na borda, principalmente em 360px", "- O pico tem espaço e acontece DEVAGAR; nenhuma animação aparece já terminada",
  "- O primeiro print convida a rolar sem setinha \"role para baixo\"", "- Movimento reduzido: TODO o conteúdo visível, legível e na ordem certa"
].join("\n");
await mkdir(saida, { recursive: true });
await writeFile(join(saida, "RELATORIO.md"), rel, "utf8");
console.log(rel);
if (problemas.length) process.exitCode = 2;
