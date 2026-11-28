#!/usr/bin/env node
// ig.mjs — Instagram público via Apify (sem login, sem conta). Lê APIFY_TOKEN do ambiente ou do .env.
// Uso:
//   node scripts/ig.mjs perfil <usuario> <pasta-saida> [maxFotos=24]
//   node scripts/ig.mjs posts  <usuario> <pasta-saida> [limite=30]
// Saída: JSON curto no stdout; arquivos em <pasta-saida>: perfil.json, posts.json, resumo.md, fotos/*.jpg, videos/*.mp4
// Reels: a imagem do post é só o frame de capa (marcada -capa-reels.jpg). Para site, use o VÍDEO (videos/) + scripts/video-site.sh.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const [, , cmd, userRaw, outDir, nArg] = process.argv;
// Chave: variável APIFY_TOKEN ou arquivo .env (na pasta atual ou nas pastas acima).
function lerEnv() {
  let d = process.cwd();
  for (let i = 0; i < 6; i++) {
    const f = path.join(d, '.env');
    if (fs.existsSync(f)) { const m = fs.readFileSync(f, 'utf8').match(/^\s*APIFY_TOKEN\s*=\s*["']?([^"'\r\n]+)/m); if (m) return m[1].trim(); }
    const up = path.dirname(d); if (up === d) break; d = up;
  }
  return '';
}
const TOKEN = process.env.APIFY_TOKEN || lerEnv();
const out = (o) => { process.stdout.write(JSON.stringify(o) + '\n'); };
if (!cmd || !userRaw || !outDir) { out({ ok: false, erro: 'uso: ig.mjs perfil|posts <usuario> <pasta> [n]' }); process.exit(2); }
if (!TOKEN) { out({ ok: false, erro: 'APIFY_TOKEN ausente — crie um arquivo .env com APIFY_TOKEN=seu_token (veja references/apify.md)' }); process.exit(0); }
const user = userRaw.replace(/^@/, '').replace(/^https?:\/\/(www\.)?instagram\.com\//, '').replace(/\/.*$/, '');
fs.mkdirSync(path.join(outDir, 'fotos'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'videos'), { recursive: true });
const MAX_VIDEOS = 8;

async function runActor(actor, input) {
  const url = `https://api.apify.com/v2/acts/${actor}/run-sync-get-dataset-items?timeout=240&format=json`;
  const r = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, 'content-type': 'application/json' }, body: JSON.stringify(input) });
  const t = await r.text();
  if (!r.ok) throw new Error(`Apify ${actor} HTTP ${r.status}: ${t.slice(0, 300)}`);
  return JSON.parse(t);
}

async function baixar(url, arq) {
  try {
    const r = await fetch(url);
    if (!r.ok) return false;
    fs.writeFileSync(arq, Buffer.from(await r.arrayBuffer()));
    return true;
  } catch { return false; }
}

const dia = (ts) => (ts ? String(ts).slice(0, 10) : 'sem-data');

function imagensDoPost(p) {
  const imgs = [];
  if (Array.isArray(p.childPosts) && p.childPosts.length) p.childPosts.forEach((c) => c.displayUrl && imgs.push(c.displayUrl));
  else if (Array.isArray(p.images) && p.images.length) imgs.push(...p.images);
  else if (p.displayUrl) imgs.push(p.displayUrl);
  return imgs;
}

async function salvarFotos(posts, max) {
  let n = 0; const salvos = [];
  for (const p of posts) {
    const imgs = imagensDoPost(p);
    for (let i = 0; i < imgs.length && n < max; i++) {
      const ehVideo = !!p.videoUrl || p.type === 'Video';
      const nome = `${dia(p.timestamp)}-${p.shortCode || p.id || n}${imgs.length > 1 ? '-' + (i + 1) : ''}${ehVideo ? '-capa-reels' : ''}.jpg`;
      if (await baixar(imgs[i], path.join(outDir, 'fotos', nome))) { n++; salvos.push(nome); }
    }
    if (n >= max) break;
  }
  return salvos;
}

// Reels/vídeos: baixa o MP4 original (qualidade cheia) — nunca usar print/capa do reels no site.
async function salvarVideos(posts) {
  const salvos = [];
  for (const p of posts) {
    if (salvos.length >= MAX_VIDEOS) break;
    if (!(p.videoUrl || p.type === 'Video')) continue;
    const nome = `${dia(p.timestamp)}-${p.shortCode || p.id}.mp4`, arq = path.join(outDir, 'videos', nome);
    let ok = p.videoUrl ? await baixar(p.videoUrl, arq) : false;
    if (!ok && p.url) { // plano B: yt-dlp no link público do post
      try { execFileSync('yt-dlp', ['-q', '-f', 'mp4/best', '-o', arq, p.url], { stdio: 'ignore', timeout: 120000 }); ok = fs.existsSync(arq); } catch { ok = false; }
    }
    if (ok) salvos.push(nome);
  }
  return salvos;
}

function resumoPosts(posts) {
  return posts.map((p) => `- ${dia(p.timestamp)} · ${p.type || ''} · ${p.likesCount ?? '?'} curtidas · ${p.url || ''}\n  ${(p.caption || '').replace(/\s+/g, ' ').slice(0, 280)}`).join('\n');
}

try {
  if (cmd === 'perfil') {
    const max = Number(nArg || 24);
    const items = await runActor('apify~instagram-profile-scraper', { usernames: [user] });
    const pf = items[0];
    if (!pf || pf.error) { out({ ok: false, erro: `perfil não encontrado ou privado: ${pf?.error || 'vazio'}` }); process.exit(0); }
    fs.writeFileSync(path.join(outDir, 'perfil.json'), JSON.stringify(pf, null, 2));
    const posts = pf.latestPosts || [];
    if (pf.profilePicUrlHD || pf.profilePicUrl) await baixar(pf.profilePicUrlHD || pf.profilePicUrl, path.join(outDir, 'fotos', 'foto-perfil.jpg'));
    const fotos = await salvarFotos(posts, max);
    const videos = await salvarVideos(posts);
    const md = `# @${pf.username} — Instagram (coletado ${new Date().toISOString().slice(0, 10)} via Apify)\n\n` +
      `- Nome: ${pf.fullName || ''}\n- Bio: ${(pf.biography || '').replace(/\n/g, ' / ')}\n- Link externo: ${pf.externalUrl || '—'}\n` +
      `- Seguidores: ${pf.followersCount ?? '?'} · Seguindo: ${pf.followsCount ?? '?'} · Posts: ${pf.postsCount ?? '?'}\n` +
      `- Conta comercial: ${pf.isBusinessAccount ? 'sim' : 'não'} · Categoria: ${pf.businessCategoryName || '—'} · Verificado: ${pf.verified ? 'sim' : 'não'}\n\n` +
      `## Últimos posts\n${resumoPosts(posts)}\n\n## Fotos salvas (${fotos.length})\nfotos/foto-perfil.jpg, ${fotos.join(', ')}\n\n` +
      `## Vídeos de reels (${videos.length}) — use estes no site, não as capas\n${videos.map((v) => 'videos/' + v).join(', ') || '—'}\n`;
    fs.writeFileSync(path.join(outDir, 'resumo.md'), md);
    out({ ok: true, usuario: pf.username, seguidores: pf.followersCount, posts: posts.length, fotos: fotos.length + 1, videos: videos.length, pasta: outDir });
  } else if (cmd === 'posts') {
    const lim = Number(nArg || 30);
    const posts = await runActor('apify~instagram-post-scraper', { username: [user], resultsLimit: lim });
    fs.writeFileSync(path.join(outDir, 'posts.json'), JSON.stringify(posts, null, 2));
    const fotos = await salvarFotos(posts, lim * 3);
    const videos = await salvarVideos(posts);
    fs.appendFileSync(path.join(outDir, 'resumo.md'), `\n## Posts adicionais (${posts.length})\n${resumoPosts(posts)}\n\nVídeos de reels: ${videos.map((v) => 'videos/' + v).join(', ') || '—'}\n`);
    out({ ok: true, usuario: user, posts: posts.length, fotos: fotos.length, videos: videos.length, pasta: outDir });
  } else {
    out({ ok: false, erro: `comando desconhecido: ${cmd}` });
  }
} catch (e) {
  out({ ok: false, erro: String(e.message || e).slice(0, 400) });
}
