---
name: site-do-cliente
description: Do Instagram ao site pronto. Recebe o @ do Instagram (e/ou o nome) de uma pessoa ou empresa, abre a pasta do cliente, coleta o Instagram público sem login (Apify: bio, números, posts, fotos reais em alta, vídeos dos reels), pesquisa tudo na web (Google Maps, avaliações, horário, Facebook, site atual, CNPJ, domínio, homônimos, concorrentes), monta o dossiê com fonte, mede a identidade no logo e entrega o site com fotos reais pela skill site-premium. Use quando pedirem "faz o site do @fulano", "pega o Instagram do cliente e monta o site", "pesquisa esse cliente", "amostra de site para prospect", "dossiê do cliente".
---

# Site do cliente — do @ ao site

O aluno manda o @ (ou o nome) e você faz o resto, nesta ordem. **Nada de texto, foto ou número inventado:** tudo que vai no site sai do Instagram, do Google ou do que o cliente mandou, com a fonte anotada.

## 0. Entrada
Precisa de **um** destes: `@usuario` do Instagram, link do perfil ou nome do negócio + cidade.
- Faltando tudo, pergunte. Tendo um, siga: o resto você descobre.
- Defina o `<slug>` (minúsculas, hífen, sem acento): `acougue-do-ze`, `barbearia-do-ze`.

## 1. Abrir a pasta do cliente
```bash
node <skill>/scripts/criar-pasta.mjs <slug> "<Nome do negócio>"
```
Cria `clientes/<slug>/` na pasta atual com a estrutura fixa e o `GUIA.md` já preenchido com o modelo:
```
GUIA.md               ← índice vivo: ler primeiro, atualizar sempre
00-resumo/            resumo.md, linha-do-tempo.md
01-identidade/        IDENTIDADE.md, logo/, fotos-reais/, videos/
02-pesquisa/          dossie.md, instagram/<usuario>/, prints/
03-site/              o site (fontes + build final)
04-documentos/        o que o cliente mandar (cardápio, tabela, briefing)
99-arquivo/           versões antigas (nunca apagar, mover para cá)
```
Já existe? Leia o `GUIA.md` e continue de onde parou.

## 2. Instagram (sem login, via Apify)
Precisa de `APIFY_TOKEN` no ambiente ou num arquivo `.env` na pasta do projeto (como criar: `references/apify.md`). Faltou a chave → pare e explique como criar; não tente abrir o Instagram no navegador (pede login).
```bash
node <skill>/scripts/ig.mjs perfil <usuario> clientes/<slug>/02-pesquisa/instagram/<usuario>
node <skill>/scripts/ig.mjs posts  <usuario> clientes/<slug>/02-pesquisa/instagram/<usuario> 30   # se precisar de mais fotos
```
Gera `perfil.json`, `resumo.md`, `fotos/` (foto de perfil + fotos em alta) e `videos/` (MP4 original dos reels).
- Rode para **cada** @ do negócio: marca, dono, filial, restaurante do mesmo grupo. Procure outros @ na bio, no link externo e nas marcações dos posts.
- Até 5 perfis sem perguntar. Mais que isso, avise o custo estimado antes (`references/apify.md`).
- Perfil privado ou inexistente → anote no dossiê e siga com Google e Facebook.

## 3. Pesquisa na web → `02-pesquisa/dossie.md`
Use a busca na web e o navegador (Playwright) para confirmar. Modelo do dossiê: `references/dossie-modelo.md`. Procure:
1. **Google Maps / Perfil da Empresa:** nome exato, endereço, telefone/WhatsApp, horário, nota, nº de avaliações, categoria, link do perfil. Tire o **PLACE_ID** (método na skill `site-premium`, seção 1b): ele vira o botão "Avaliar no Google". Print em `prints/`.
2. **Facebook, site atual, iFood/catálogo, Linktree:** o que já existe e o estado (abandonado? sem site?).
3. **CNPJ público** (consulta pública pelo nome/endereço): razão social, abertura, atividade. Serve para confirmar o negócio. **Não publique no site** dados de pessoa física (CPF, nome de sócio, endereço residencial).
4. **Domínio:** o nome tem `.com.br`? Consulte `https://rdap.registro.br/domain/<dominio>.com.br` (gratuito, JSON): registrado? em nome de quem? aponta para algum site? Domínio pago e vazio é argumento de venda.
5. **Homônimos e risco de marca:** pesquise o nome entre aspas. Se outra pessoa ou empresa com o mesmo nome aparece (notícia, outro site), anote e **não misture**: é outra pessoa.
6. **Concorrentes locais** (3–6): nome, bairro, o que oferecem, faixa de preço pública. Vira a leitura de posicionamento.
7. **Diagnóstico em 3–4 frases** que viram argumento ("79 mil seguidores e nenhum site", "o Google aponta para um Facebook parado").

Regra do dossiê: **todo dado com fonte**. O que não foi confirmado fica `PENDENTE` e **não vai para o site**. No fim, a lista "Perguntar ao cliente".

## 4. Identidade → `01-identidade/IDENTIDADE.md`
1. **Logo:** a foto de perfil costuma ser o logo; confirme olhando a imagem e copie para `01-identidade/logo/`. Logo melhor no Facebook ou no site? Use o melhor.
2. **Cores medidas, nunca a olho:**
   ```bash
   node <skill>/scripts/cores.mjs clientes/<slug>/01-identidade/logo/<logo>
   ```
   Devolve as cores dominantes com hex e %. Meça também 2–3 fotos do espaço (fachada, balcão, salão): elas dão a cor de apoio.
3. **Motivos do espaço físico:** olhe as fotos e anote 2–4 elementos que só esse lugar tem (tijolinho, madeira, neon, azulejo, uniforme). Viram detalhes do site.
4. **Tom:** frases do próprio perfil (bio, legendas). O site fala como o cliente fala.
5. Tipografia: escolha um par que combine com o lettering do logo (ex.: selo robusto → Barlow Condensed; marca delicada → serifa). Nunca fonte do sistema.
Modelo: `references/identidade-modelo.md`.

## 5. Fotos e vídeos reais
1. **Abra e olhe** as fotos baixadas. Escolha as reais e boas: fachada, interior, produto, equipe, dono. Descarte print de texto, meme e arte de promoção.
2. Copie as escolhidas para `01-identidade/fotos-reais/AAAA-MM-DD-descricao.jpg`.
3. **Reels = vídeo, nunca a capa** (a capa fica borrada). Escolha o reels mais bonito e o trecho de 4–6 s:
   ```bash
   node <skill>/scripts/video-site.mjs <reels.mp4> clientes/<slug>/03-site/assets/<nome> <inicio-seg> <duracao-seg>
   ```
   Gera `<nome>.mp4` (~0,5 MB, mudo, 720 px) + `<nome>-poster.webp`.
4. Foto baixa (640–720 px) → moldura menor (4:5), nunca tela cheia esticada.
5. Faltou foto de um assunto → card tipográfico. Foto de banco só se não houver nada, marcada no GUIA com o motivo.

## 6. Site
Siga a skill **`site-premium`** (pergunta "padrão ou premium?") usando o que está na pasta:
- Cores e fontes do `IDENTIDADE.md`, fotos de `fotos-reais/`, vídeos de `03-site/assets/`.
- Textos só do dossiê e do perfil; o que é `PENDENTE` fica fora.
- **Sem preço, depoimento, prêmio ou número** que o cliente não confirmou.
- Negócio local: os 3 botões do Google (avaliar, ver avaliações, como chegar) + WhatsApp.
- Saída em `clientes/<slug>/03-site/`. Antes de dizer que está pronto: skill **`site-otimizado`** + prints 1440 / 390 / 360.

## 7. Fechar
Atualize o `GUIA.md` ("Onde está cada coisa", "Decisões", "Pendências do cliente") e responda ao usuário com:
1. Resumo do negócio em 3 linhas + o diagnóstico.
2. O que foi usado de cada fonte.
3. Link/caminho do site + prints.
4. **Perguntas para o cliente** (preços, entrega, horários que faltaram, domínio, autorização das fotos).

## Regras
- Só dados públicos. Não seguir, curtir, comentar nem mandar mensagem a ninguém.
- Fotos do cliente são do cliente: use só no material para ele. **Antes de publicar no domínio do cliente, autorização das fotos.**
- LGPD: dados pessoais de terceiros que aparecem em posts (clientes, crianças, placas) não vão para o site.
- Prévia antes do ar: publique com `noindex` até o cliente aprovar.
- Nunca diga que "o Instagram exige login": use a Apify.
