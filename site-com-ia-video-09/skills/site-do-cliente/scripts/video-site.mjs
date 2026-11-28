#!/usr/bin/env node
// video-site.mjs — reels do cliente → vídeo leve para site (loop curto, mudo, ~0,5 MB) + poster WebP.
// Uso: node video-site.mjs <reels.mp4> <saida-sem-extensao> [inicio=0] [duracao=6] [largura=720]
// HTML: <video autoplay muted loop playsinline preload="metadata" poster="<saida>-poster.webp" width="720" height="1280"
//         aria-label="<o que aparece>"><source src="<saida>.mp4" type="video/mp4"></video>
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [, , entrada, saida, ini = '0', dur = '6', w = '720'] = process.argv;
if (!entrada || !saida) { console.log('uso: node video-site.mjs <reels.mp4> <saida-sem-extensao> [inicio] [duracao] [largura]'); process.exit(2); }
fs.mkdirSync(path.dirname(path.resolve(saida)), { recursive: true });
const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });

ff(['-ss', ini, '-t', dur, '-i', entrada, '-an', '-vf', `scale='min(${w},iw)':-2:flags=lanczos,fps=30`,
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '31', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${saida}.mp4`]);
ff(['-i', `${saida}.mp4`, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '80', `${saida}-poster.webp`]);

for (const f of [`${saida}.mp4`, `${saida}-poster.webp`]) console.log(`${Math.round(fs.statSync(f).size / 1024)} KB  ${f}`);
const kb = fs.statSync(`${saida}.mp4`).size / 1024;
console.log(kb <= 800 ? 'OK: vídeo dentro da meta (≤ 800 KB).' : 'Acima de 800 KB: encurte para 4–5 s ou use largura 540.');
