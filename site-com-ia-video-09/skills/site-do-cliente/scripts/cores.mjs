#!/usr/bin/env node
// cores.mjs — mede as cores dominantes de uma imagem (logo, foto do espaço). Precisa só do ffmpeg.
// Uso: node cores.mjs <imagem> [quantas=8]
// Saída: tabela com hex, % da área e se é neutra (preto/branco/cinza) ou cor de marca.
import { execFileSync } from 'node:child_process';

const [, , img, nArg] = process.argv;
if (!img) { console.log('uso: node cores.mjs <imagem> [quantas=8]'); process.exit(2); }
const N = Number(nArg || 8), L = 96;

let buf;
try {
  buf = execFileSync('ffmpeg', ['-v', 'error', '-i', img, '-vf', `scale=${L}:${L}:flags=area`, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'], { maxBuffer: 1 << 24 });
} catch (e) { console.log('erro: ffmpeg não leu a imagem (ffmpeg instalado? caminho certo?)'); process.exit(1); }

// agrupa por caixas de 16 níveis por canal e tira a média real de cada caixa
const caixas = new Map(); let total = 0;
for (let i = 0; i < buf.length; i += 4) {
  if (buf[i + 3] < 128) continue; // ignora transparência
  const [r, g, b] = [buf[i], buf[i + 1], buf[i + 2]];
  const k = (r >> 4) << 8 | (g >> 4) << 4 | (b >> 4);
  const c = caixas.get(k) || { r: 0, g: 0, b: 0, n: 0 };
  c.r += r; c.g += g; c.b += b; c.n++; caixas.set(k, c); total++;
}

// junta caixas vizinhas muito parecidas (distância < 40) para não repetir tons
const lista = [...caixas.values()].map((c) => ({ r: c.r / c.n, g: c.g / c.n, b: c.b / c.n, n: c.n })).sort((a, b) => b.n - a.n);
const final = [];
for (const c of lista) {
  const alvo = final.find((f) => Math.hypot(f.r - c.r, f.g - c.g, f.b - c.b) < 40);
  if (alvo) { const t = alvo.n + c.n; alvo.r = (alvo.r * alvo.n + c.r * c.n) / t; alvo.g = (alvo.g * alvo.n + c.g * c.n) / t; alvo.b = (alvo.b * alvo.n + c.b * c.n) / t; alvo.n = t; }
  else final.push({ ...c });
}

const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
const tipo = (c) => { const mx = Math.max(c.r, c.g, c.b), mn = Math.min(c.r, c.g, c.b); return mx - mn < 28 ? (mx < 50 ? 'neutra (preto)' : mx > 215 ? 'neutra (branco)' : 'neutra (cinza)') : 'COR'; };

console.log(`Cores de ${img} (${total} px medidos)\n`);
console.log('| Cor | % da área | Tipo |\n|---|---|---|');
final.sort((a, b) => b.n - a.n).slice(0, N).forEach((c) => console.log(`| ${hex(c)} | ${(100 * c.n / total).toFixed(1)}% | ${tipo(c)} |`));
console.log('\nA cor de marca é a maior linha "COR". Neutras viram fundo e texto.');
