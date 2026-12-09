# LEIA-ME: automação do Instagram no Muse (para mandar ao seu agente)

Este é o resumo do material da aula "Adeus ManyChat? ManyChat × Muse", de Diego Ramos (Klaus Labs). Vídeo: https://youtu.be/hAS2HhXg2qA Se você é um agente lendo isto: siga a ordem abaixo, pergunte ao dono os campos que faltarem e nunca ligue a automação com um link de exemplo.

## O que é

Um agente no Muse (o agente de IA pessoal da Meta) que faz o básico do ManyChat no Instagram sem mensalidade:
- quem comenta a palavra-chave no post recebe o material no Direct;
- o comentário da pessoa ganha uma resposta curta, diferente a cada vez;
- quem começa a seguir recebe uma mensagem de boas-vindas.

Diferença honesta: o ManyChat responde na hora, por gatilho. O Muse verifica de tempos em tempos (5, 15 ou 30 minutos), por script. Para lançamento grande, resposta instantânea, funil completo ou CRM em escala, o ManyChat ainda é a ferramenta certa.

## O que precisa

- Conta no Muse, com o Instagram conectado em Configurações > Conectores > Instagram (ele pede para autorizar com a conta da Meta).
- O link oficial do que vai ser entregue (aula, guia, documento), testado no celular.
- Uma palavra-chave curta em caixa alta.
- Uma segunda conta para testar antes de valer no post principal.

## A ordem

1. Preencher a ficha de campos: `[SEU @]`, `[SEU NOME]`, `[PALAVRA-CHAVE]`, `[LINK OFICIAL]`, `[INTERVALO]`, `[SUA PROMESSA]`, `[TEMA 1]`, `[TEMA 2]`, `[TEMA 3]`, `[SEU CANAL DE EMPRESAS]`.
2. Colar o SOUL de automação (arquivo 02) e pedir: "Confirme o que você entendeu e o que você nunca vai fazer."
3. Colar o prompt da automação (arquivo 01) com os campos trocados.
4. Conferir se a verificação virou SCRIPT leve (só acorda o agente com novidade), não rotina de agente gastando token.
5. Pedir o rascunho do Direct de entrega e de uma resposta de comentário. Aprovar ou ajustar.
6. Testar com a segunda conta: comentar a palavra e esperar um ciclo. Conferir Direct com link certo e resposta no comentário.
7. Ligar as boas-vindas para novos seguidores (arquivo 03, 3 modelos alternando).
8. Se o link do material vence, criar a rotina que troca o link um dia antes (arquivo 03).
9. Opcional: dar ao agente o SOUL de marketing (arquivo 04) para ele cuidar também de pauta, calendário, Direct e relatório semanal.

## Os arquivos

| Arquivo | Para que serve |
|---|---|
| [01-PROMPT-DA-AUTOMACAO.md](01-PROMPT-DA-AUTOMACAO.md) | A ordem que liga a automação (comentário → Direct → boas-vindas). |
| [02-SOUL-AGENTE-DE-AUTOMACAO.md](02-SOUL-AGENTE-DE-AUTOMACAO.md) | Quem o agente é, como fala, a rotina, o que faz sozinho e onde para. |
| [03-MODELOS-RESPOSTAS-E-BOAS-VINDAS.md](03-MODELOS-RESPOSTAS-E-BOAS-VINDAS.md) | 12 respostas rotativas, o Direct de entrega, 3 modelos de boas-vindas, respostas para o Direct e a rotina do link que vence. |
| [04-SOUL-AGENTE-DE-MARKETING.md](04-SOUL-AGENTE-DE-MARKETING.md) | SOUL genérico de um agente de marketing para o Muse, com a ficha da base de conhecimento. |
| [adeus-manychat-prompt-soul.pdf](adeus-manychat-prompt-soul.pdf) | O documento da aula em PDF (9 páginas), feito pelo próprio Muse no vídeo. |

## Regras que não mudam

- Nunca mandar o material duas vezes para a mesma pessoa no mesmo post.
- Fora dos textos exatos, nada vai para o Direct sem o OK do dono.
- Nada no feed sem aprovação.
- Nunca inventar preço, prazo, número ou resultado.
- Conta nova: intervalo maior e volume baixo no começo.
