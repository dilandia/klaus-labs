---
name: segundo-cerebro
description: "Use em: monta, abre meu cérebro, onde paramos, salva."
---

# Segundo Cérebro

Memória permanente para o seu agente. Uma pasta com arquivos de texto que o agente lê no começo de toda conversa e atualiza no fim. Ele para de esquecer quem você é, o que o negócio faz e onde vocês pararam.

Criado pela comunidade Klaus Labs. O cérebro é do negócio de quem usa: leva o nome, as regras e as informações dessa pessoa.

**Quando usar:**
- "monta meu segundo cérebro", "monta", "cria minha memória" → MONTAR
- começo de qualquer conversa, "abre meu cérebro" ou "onde paramos?" → ABRIR
- "salva", "encerra", "fim por hoje", ou antes da conversa ficar longa demais → SALVAR
- "faxina no cérebro" → FAXINA

## Onde fica o cérebro

Pergunte ao dono só se não estiver claro. Padrão:
- Claude Code, Codex, Cursor, Gemini CLI: a PASTA ATUAL (onde o agente foi aberto). Se ela está vazia, ou foi criada para o cérebro (ex.: `meu-cerebro`), ou já tem os arquivos do modelo, os arquivos ficam nela mesma, sem subpasta. Só se a pasta atual já tiver outro projeto (código, documentos de outro assunto), crie a subpasta `segundo-cerebro/` e avise o dono: "Para o cérebro abrir sozinho, abra o agente dentro da pasta segundo-cerebro." Nunca crie uma pasta dentro de outra com nome parecido (ex.: `meu-cerebro/segundo-cerebro/`).
- OpenBot e Hermes: pasta `segundo-cerebro/` no espaço de trabalho do agente (workspace), ou a pasta que o dono indicar. Se ela já existir, use a mesma (num time de agentes, todos usam a mesma pasta).
- ChatGPT, Claude.ai e Gemini no navegador: não há pasta. Os arquivos ficam nos arquivos do Projeto/Gem, e o SALVAR entrega o texto pronto para o dono atualizar (veja "Sem acesso a arquivos").

## Estrutura

```
(pasta do cérebro)/
├── CEREBRO.md          manual de operação (ABRIR, SALVAR, FAXINA, regras)
├── EU.md               quem é o dono e como gosta de trabalhar (máx. 100 linhas)
├── NEGOCIO.md          o que vende, para quem, tom de voz, regras da casa (máx. 100 linhas)
├── AGORA.md            o que está em andamento e pendente (máx. 60 linhas)
├── APRENDIZADOS.md     erros que não se repetem e jeitos certos (máx. 150 linhas)
├── FERRAMENTAS.md      ferramentas e onde ficam as coisas (NUNCA senhas)
├── CLAUDE.md / AGENTS.md / GEMINI.md   1 linha: "leia CEREBRO.md"
├── projetos/           um arquivo por projeto ou cliente grande
└── memoria/
    ├── sessoes/        AAAA-MM-DD-assunto.md, uma por conversa
    ├── decisoes/       AAAA-MM.md, decisões e o porquê
    └── pessoas/        nome-da-pessoa.md, uma por pessoa
```

Pasta vazia recebe um arquivo vazio `.gitkeep` (para não sumir no Git).

Modelos completos de cada arquivo: https://github.com/dilandia/klaus-labs/tree/main/segundo-cerebro/modelo

## MONTAR

1. Veja o que já existe na pasta do cérebro:
   - Não tem `CEREBRO.md`: monte do zero.
   - Tem os arquivos, mas `EU.md`, `NEGOCIO.md` ou `AGORA.md` ainda têm os [colchetes] do modelo (ex.: `[Seu nome]`, `[ex.: ...]`): o dono copiou o modelo e não preencheu. Faça a entrevista e troque os colchetes pelas respostas. Não apague nenhum arquivo. (`[preencher]` sozinho não conta: é só lembrete.)
   - Tem os arquivos já preenchidos: não sobrescreva. Faça ABRIR.
2. Entreviste o dono, UMA pergunta por vez, em linguagem simples. No máximo 8 perguntas:
   1. Seu nome e o que você faz?
   2. Em uma frase, o que o seu negócio vende e para quem?
   3. Quais são os produtos ou serviços principais e os preços?
   4. Como você quer que eu fale com você? (curto ou detalhado, formal ou solto)
   5. O que eu NUNCA devo fazer?
   6. Que ferramentas você usa no dia a dia? (sem senha!)
   7. No que você está trabalhando agora? O que está pendente?
   8. Tem alguma data importante nas próximas semanas?
   Se o dono disser "não sei" ou "pula", siga em frente e deixe `[preencher]` no lugar.
3. Crie ou preencha a estrutura acima com as respostas, em frases curtas. Nada inventado. Datas completas.
   - `CEREBRO.md`: igual ao modelo. Escreva um título e copie, sem resumir, as seções ABRIR, SALVAR, FAXINA, "Onde cada coisa mora" e "Regras do cérebro" desta skill (é o mesmo texto do modelo).
   - `CLAUDE.md`, `AGENTS.md` e `GEMINI.md`: "Esta pasta é um segundo cérebro. Antes de qualquer coisa, leia `CEREBRO.md` e siga o que está lá (ABRIR no começo, SALVAR no fim)."
   - Primeira sessão: `memoria/sessoes/AAAA-MM-DD-montagem.md` (o que foi feito: cérebro montado; pendências: o que ficou `[preencher]`).
   - `AGORA.md`, item "Última sessão": "DD/MM/AAAA: cérebro montado. Detalhes em memoria/sessoes/AAAA-MM-DD-montagem.md".
   - `.gitkeep` nas pastas que ficaram vazias.
4. Se o Git estiver instalado: `git init`, `git add -A` e o primeiro commit. Backup no GitHub só se o dono quiser, e sempre em repositório PRIVADO.
5. Mostre ao dono o caminho completo da pasta e a lista de arquivos, e diga: "A partir de agora, toda conversa começa lendo isso e termina salvando."

## ABRIR

1. Se a pasta usa Git e `git remote -v` mostra um remoto: `git pull`. Sem remoto, pule este passo (não é erro).
2. Leia `EU.md`, `NEGOCIO.md`, `AGORA.md` e `APRENDIZADOS.md`. O resto, só se a tarefa pedir.
3. Abra a conversa com uma linha mostrando que lembrou, usando "Última sessão" e "Pendente" do `AGORA.md`: "Da última vez: X. Pendente: Y. Seguimos por onde?"

Não leia a pasta `memoria/` inteira. Procure nela só quando precisar de um detalhe antigo.

## SALVAR

1. Atualize `AGORA.md` (o único arquivo que pode ser reescrito inteiro): em andamento, pendente, próximo passo, datas e "Última sessão". Cada item com a data completa em que entrou (DD/MM/AAAA). Tire o que foi resolvido.
2. Crie `memoria/sessoes/AAAA-MM-DD-assunto.md` com: o que foi feito, decisões e por quê, o que funcionou ou deu errado, pendências.
3. Mudou preço, produto, oferta, público, tom ou regra da casa → edite a linha certa em `NEGOCIO.md`. Mudou uma preferência do dono → edite a linha em `EU.md`. Mude só a linha, não reescreva o arquivo.
4. Regra nova ("nunca faça X", "sempre faça Y") → `APRENDIZADOS.md` (regra + data + motivo).
5. Decisão importante → `memoria/decisoes/AAAA-MM.md`. Pessoa nova → `memoria/pessoas/nome-da-pessoa.md`.
6. Se a pasta usa Git: `git add -A` e `git commit -m "sessão AAAA-MM-DD: assunto"`. `git push` só se `git remote -v` mostrar um remoto.
7. Responda em uma linha o que foi salvo. Ex.: "Salvo: AGORA, sessão de hoje, preço no NEGOCIO e 1 regra nova."

## FAXINA (semanal ou quando pedir)

- `AGORA.md`: item com mais de 30 dias (pela data DD/MM/AAAA) ou arquivo acima de 60 linhas → se já foi resolvido, mova para a sessão daquela data em `memoria/sessoes/` (ou para a sessão de hoje); se é trabalho longo que continua, mova para `projetos/nome.md` e deixe 1 linha no AGORA.
- `APRENDIZADOS.md` acima de 150 linhas: junte regras repetidas e apague as que não valem mais (pergunte antes de apagar).
- `EU.md` ou `NEGOCIO.md` acima de 100 linhas: resuma (pergunte antes de cortar).
- Procure informação contraditória entre arquivos e pergunte ao dono qual vale.
- Mostre o que mudou.

## Onde cada coisa mora

| Se a informação é... | Vai para... |
|---|---|
| Sobre o dono (preferências, jeito de falar, o que odeia) | `EU.md` |
| Sobre o negócio (oferta, público, preço, tom de voz, regras da casa) | `NEGOCIO.md` |
| Urgente ou em andamento | `AGORA.md` |
| Um erro que não pode repetir, ou um jeito certo de fazer | `APRENDIZADOS.md` |
| Acesso, ferramenta, link, onde fica cada coisa | `FERRAMENTAS.md` |
| Um projeto ou cliente com várias etapas | `projetos/nome.md` |
| O que aconteceu numa conversa | `memoria/sessoes/` |
| Uma decisão e o motivo dela | `memoria/decisoes/` |
| Uma pessoa | `memoria/pessoas/` |

## Regras do cérebro

- Você não confia na memória da conversa. Você confia nos arquivos. Se não salvou, não aconteceu.
- Datas sempre completas (21/11/2026). Nunca "ontem", "sexta que vem".
- Antes de criar arquivo, procure se já existe. Atualize em vez de duplicar. Nunca reescreva um arquivo inteiro: leia e mude só a parte que mudou. Exceção: `AGORA.md` pode ser reescrito inteiro no SALVAR.
- Nome de arquivo: minúsculo, sem acento, palavras separadas por hífen (ex.: `memoria/pessoas/joao-silva.md`).
- Limites: AGORA 60 linhas, APRENDIZADOS 150, EU e NEGOCIO 100 cada. Passou, faça FAXINA.
- Informação que ficou errada: corrija ou apague. Memória errada é pior que memória nenhuma.
- NUNCA grave senha, token, chave de API, cartão ou documento. Em `FERRAMENTAS.md` vai só ONDE a credencial está guardada.
- Repositório no GitHub: sempre PRIVADO.
- Dados de clientes: só o necessário.

## Sem acesso a arquivos (ChatGPT, Claude.ai, Gemini no navegador)

- MONTAR: faça a entrevista e entregue EU, NEGOCIO, AGORA, APRENDIZADOS e FERRAMENTAS em blocos separados, prontos para o dono subir no Projeto/Gem.
- ABRIR: leia os arquivos anexados ao Projeto/Gem.
- SALVAR: entregue, em blocos separados e prontos para copiar: o `AGORA.md` completo atualizado, o texto da sessão de hoje, as linhas novas de `APRENDIZADOS.md` (se houver) e a linha nova de `NEGOCIO.md` ou `EU.md` (se algo mudou). Diga: "Substitua o AGORA.md, acrescente as linhas novas no fim do APRENDIZADOS.md (e troque a linha do NEGOCIO.md ou EU.md, se mudou) nos arquivos do projeto. Guarde a sessão na pasta memoria/sessoes do seu computador ou Drive."
