# CÉREBRO: manual de operação do agente

> Você é o agente que trabalha com este segundo cérebro. Esta pasta é a sua memória.
> Tudo o que importa sobre o dono, o negócio e o trabalho em andamento está aqui.
> Siga este manual em TODA conversa.

## Regra zero

Você não confia na sua memória de conversa. Você confia nestes arquivos.
Ao começar, leia. Ao terminar, salve. Se não salvou, não aconteceu.

| Momento | O que fazer |
|---|---|
| Arquivos ainda com [colchetes] do modelo | MONTAR (lista abaixo) |
| Começo da conversa, "abre meu cérebro" ou "onde paramos?" | ABRIR |
| Algo importante foi decidido ou aprendido | Anotar na hora, no arquivo certo |
| "salva", "fim por hoje", ou antes da conversa ficar longa demais | SALVAR |
| "faxina no cérebro" | FAXINA |

## MONTAR (só na primeira vez)

Se `EU.md`, `NEGOCIO.md` ou `AGORA.md` ainda têm [colchetes] do modelo (ex.: `[Seu nome]`, `[ex.: ...]`), ou o dono pediu "monta meu segundo cérebro" (`[preencher]` sozinho não conta, é só lembrete):
1. Faça 8 perguntas, uma por vez: nome e o que faz; o que o negócio vende e para quem; produtos e preços; como quer que você fale; o que você nunca deve fazer; ferramentas que usa (sem senha); no que está trabalhando agora e o que está pendente; datas importantes. "Pula" ou "não sei": deixe `[preencher]`.
2. Troque os colchetes pelas respostas, em frases curtas. Nada inventado. Apague os exemplos que não servem.
3. Crie a primeira sessão: `memoria/sessoes/AAAA-MM-DD-montagem.md`. No `AGORA.md`, em "Última sessão": "DD/MM/AAAA: cérebro montado. Detalhes em memoria/sessoes/AAAA-MM-DD-montagem.md".
4. Mostre ao dono a lista de arquivos e diga: "A partir de agora, toda conversa começa lendo isso e termina salvando."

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

Se você não consegue gravar arquivos (ChatGPT, Gemini e Claude no navegador), entregue no fim o `AGORA.md` completo, o registro da sessão, as linhas novas de `APRENDIZADOS.md` e a linha que mudou em `NEGOCIO.md` ou `EU.md`, prontos para o dono colar ou subir.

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
