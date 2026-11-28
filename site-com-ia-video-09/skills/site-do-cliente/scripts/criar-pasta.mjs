#!/usr/bin/env node
// criar-pasta.mjs — abre a pasta padrão de um cliente com GUIA.md.
// Uso: node criar-pasta.mjs <slug> "<Nome do negócio>" [pasta-base=clientes]
import fs from 'node:fs';
import path from 'node:path';

const [, , slugRaw, nome, base = 'clientes'] = process.argv;
if (!slugRaw || !nome) { console.log('uso: node criar-pasta.mjs <slug> "<Nome do negócio>" [pasta-base]'); process.exit(2); }
const slug = slugRaw.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const raiz = path.resolve(base, slug);
const hoje = new Date().toISOString().slice(0, 10);

const pastas = ['00-resumo', '01-identidade/logo', '01-identidade/fotos-reais', '01-identidade/videos',
  '02-pesquisa/instagram', '02-pesquisa/prints', '03-site', '04-documentos', '99-arquivo'];
const jaExistia = fs.existsSync(path.join(raiz, 'GUIA.md'));
for (const p of pastas) fs.mkdirSync(path.join(raiz, p), { recursive: true });

const escrever = (arq, txt) => { const f = path.join(raiz, arq); if (!fs.existsSync(f)) fs.writeFileSync(f, txt); };

escrever('GUIA.md', `# ${nome} — GUIA
Fase: Prospect · Atualizado: ${hoje}

## Resumo (5 linhas)
O que é o negócio, cidade, quem decide, o que vamos entregar, próximo passo.

## Contatos e canais
- Instagram:
- WhatsApp:
- Endereço:
- Google (perfil):
- Site/domínio:

## Onde está cada coisa
| O quê | Onde | Atualizado |
|---|---|---|
| Resumo | 00-resumo/resumo.md | ${hoje} |
| Logo e paleta | 01-identidade/IDENTIDADE.md | |
| Fotos reais escolhidas | 01-identidade/fotos-reais/ | |
| Dossiê | 02-pesquisa/dossie.md | |
| Instagram (perfil, posts, fotos brutas) | 02-pesquisa/instagram/ | |
| Prints da pesquisa | 02-pesquisa/prints/ | |
| Site | 03-site/ | |
| O que o cliente mandou | 04-documentos/ | |

## Decisões
- ${hoje} — pasta criada

## Pendências do cliente (perguntas abertas)
1.
`);
escrever('00-resumo/resumo.md', `# ${nome} — resumo (${hoje})\n\n- \n`);
escrever('00-resumo/linha-do-tempo.md', `# ${nome} — linha do tempo\n\n- ${hoje} — pasta aberta\n`);
escrever('02-pesquisa/dossie.md', `# Dossiê — ${nome}\nModelo: references/dossie-modelo.md da skill site-do-cliente.\n`);
escrever('01-identidade/IDENTIDADE.md', `# ${nome} — Identidade\nModelo: references/identidade-modelo.md da skill site-do-cliente.\n`);

console.log(JSON.stringify({ ok: true, slug, pasta: raiz, jaExistia }));
