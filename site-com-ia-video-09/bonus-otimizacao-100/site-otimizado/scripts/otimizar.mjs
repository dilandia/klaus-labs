// Uso: node otimizar.mjs <raiz-do-site> <pagina1/index.html> [...]
import fs from 'node:fs';
import path from 'node:path';

const [root, ...pages] = process.argv.slice(2);
const bakDir = path.join(root, '_bak-otimizar-20261103');
fs.mkdirSync(bakDir, { recursive: true });

const FONT_FACE = `<style>
@font-face{font-family:'Anton';font-weight:400;font-style:normal;font-display:swap;src:url(/mp/fonts/1Ptgg87LROyAm3Kz-C8.woff2) format('woff2')}
@font-face{font-family:'Inter';font-weight:400 800;font-style:normal;font-display:swap;src:url(/mp/fonts/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2) format('woff2')}
@font-face{font-family:'Kalam';font-weight:400;font-style:normal;font-display:swap;src:url(/mp/fonts/YA9dr0Wd4kDdMthROCc.woff2) format('woff2')}
@font-face{font-family:'Kalam';font-weight:700;font-style:normal;font-display:swap;src:url(/mp/fonts/YA9Qr0Wd4kDdMtDqHTLMkiQ.woff2) format('woff2')}
</style>`;
const ff = (fam, w, st, file) => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${st};font-display:swap;src:url(/mp/fonts/${file}.woff2) format('woff2')}`;
const FACES = {
  'Anton': ff('Anton', 400, 'normal', '1Ptgg87LROyAm3Kz-C8'),
  'Inter': ff('Inter', '400 800', 'normal', 'UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7'),
  'Kalam': ff('Kalam', 400, 'normal', 'YA9dr0Wd4kDdMthROCc') + '\n' + ff('Kalam', 700, 'normal', 'YA9Qr0Wd4kDdMtDqHTLMkiQ'),
  'Hanken+Grotesk': ff('Hanken Grotesk', '400 800', 'normal', 'ieVn2YZDLWuGJpnzaiwFXS9tYtpd59A'),
  'Instrument+Serif': ff('Instrument Serif', 400, 'normal', 'jizBRFtNs2ka5fXjeivQ4LroWlx-6zUTjg') + '\n' + ff('Instrument Serif', 400, 'italic', 'jizHRFtNs2ka5fXjeivQ4LroWlx-6zAjjH7M'),
};
const PRE = { 'Inter': 'UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7', 'Hanken+Grotesk': 'ieVn2YZDLWuGJpnzaiwFXS9tYtpd59A', 'Anton': '1Ptgg87LROyAm3Kz-C8' };
function fontBlock(url) {
  const fams = [...url.matchAll(/family=([^:&]+)/g)].map(m => m[1]);
  const faces = fams.map(f => { if (!FACES[f]) throw new Error('fonte sem self-host: ' + f); return FACES[f]; }).join('\n');
  const pre = fams.filter(f => PRE[f]).map(f => `<link rel="preload" href="/mp/fonts/${PRE[f]}.woff2" as="font" type="font/woff2" crossorigin>`).join('\n');
  return pre + '\n<style>\n' + faces + '\n</style>';
}

function symbol(name) {
  const svg = fs.readFileSync(path.join(root, 'mp/icons', name + '.svg'), 'utf8');
  const inner = svg.replace(/<!--[\s\S]*?-->/g, '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/\s+/g, ' ').trim();
  return `<symbol id="i-${name}" viewBox="0 0 24 24">${inner}</symbol>`;
}

for (const p of pages) {
  const file = path.join(root, p);
  let h = fs.readFileSync(file, 'utf8');
  const bak = path.join(bakDir, p.replace(/[\\/]/g, '__'));
  if (!fs.existsSync(bak)) fs.writeFileSync(bak, h);
  const before = Buffer.byteLength(h);

  // 1. fontes: Google Fonts -> self-host (woff2 latin, font-display swap, preload)
  h = h.replace(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*/g, '')
       .replace(/<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin>\s*/g, '')
       .replace(/<link href="(https:\/\/fonts\.googleapis\.com\/css2[^"]*)"[^>]*>/, (m, u) => fontBlock(u));

  // 2. ícones: <i data-lucide> -> <svg><use> com sprite inline (sem JS, sem unpkg)
  const used = new Set();
  h = h.replace(/<i data-lucide="([a-z0-9-]+)"><\/i>/g, (_, n) => {
    used.add(n);
    return `<svg class="lucide" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  });
  if (used.size) {
    const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">${[...used].sort().map(symbol).join('')}</svg>`;
    h = h.replace(/<body([^>]*)>/, (m) => m + '\n' + sprite);
  }
  h = h.replace(/<script src="https:\/\/unpkg\.com\/lucide@[^"]*"><\/script>\s*/g, '');
  h = h.replace(/try \{ lucide\.createIcons\(\); \} catch \(e\) \{\}\s*\n?/g, '');

  // 3. scripts não bloqueiam a renderização
  h = h.replace(/<script src="(\.\.\/)+mp\/rastreio\.js"><\/script>/g, (m) => m.replace('<script ', '<script defer '));

  // 4. imagens: decodificação assíncrona
  h = h.replace(/<img (?![^>]*decoding=)/g, '<img decoding="async" ');

  fs.writeFileSync(file, h);
  console.log(p, before, '->', Buffer.byteLength(h), 'ícones:', used.size, 'lucide restante:', /lucide\.|unpkg|googleapis/.test(h.replace(/class="lucide"/g, '')));
}
