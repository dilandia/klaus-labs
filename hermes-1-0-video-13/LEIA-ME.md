# LEIA-ME: Hermes Agent 1.0 (para mandar ao seu agente)

Este é o resumo do material da aula "Hermes Agent 1.0: liguei a VPS no meu computador", de Diego Ramos (Klaus Labs). Vídeo: https://youtu.be/K_7TfiIfcAI Se você é um agente lendo isto: ajude o dono a seguir a ordem abaixo, rode só os comandos que ele pedir e nunca peça para ele colar senha, endereço do painel ou código de autorização num lugar público.

## O que é

O Hermes Agent saiu do beta (versão 1.0, da Nous Research). O que muda na prática:
- o mesmo agente no PC, no Webapp, na VPS e na nuvem (Hermes Cloud), tudo conectado;
- o agente da VPS pode usar o computador do dono, com permissão (vem desligado);
- agentes de máquinas diferentes conversando em grupo;
- cerca de 15% menos token e atualização até 50x mais rápida, segundo a Nous;
- interface nova: Chats, Agents, Library, Routines, Settings > Machines e Settings > Providers & Keys.

## O que precisa

- Hermes Agent numa VPS (no vídeo: Hostinger, instalação em 1 clique, já vem na 1.0).
- App Hermes Desktop no computador do dono.
- Usuário e senha do Hermes da VPS (login do painel web dele).
- Assinatura do Claude (Pro ou Max) ou outro provedor de IA.

## A ordem

1. Ver a versão, no terminal da VPS: `hermes --version` (na 1.0 aparece "Hermes Agent v1.0.0").
2. Se não for a 1.0: `hermes update --check` e depois `hermes update`.
3. Ligar a assinatura do Claude: `hermes auth add anthropic --type oauth`, abrir o link, fazer login, colar o código no terminal. Conferir com `hermes auth list anthropic` e em Settings > Providers & Keys. Testar com um "olá" no chat.
4. Pegar o endereço do Hermes da VPS: Chats > This device > três pontinhos > Address.
5. No app do PC: Settings > Machines > Add connection > Remote machine. Nome + endereço > Sign in (usuário e senha do Hermes da VPS) > Save connection.
6. Ainda em Settings > Machines: Your computer > Execution on this computer > Ask every time.
7. Teste: pedir ao agente da VPS para listar a pasta Downloads do PC. Autorizar no chat quando ele pedir.

## Os arquivos

| Arquivo | Para que serve |
|---|---|
| [01-COMANDOS-VERSAO-E-ATUALIZAR.txt](01-COMANDOS-VERSAO-E-ATUALIZAR.txt) | Ver a versão e atualizar. |
| [02-CONECTAR-A-VPS-NO-APP-DO-PC.md](02-CONECTAR-A-VPS-NO-APP-DO-PC.md) | Remote machine, liberar o acesso ao computador e o teste da pasta Downloads. |
| [03-LIGAR-A-ASSINATURA-DO-CLAUDE.txt](03-LIGAR-A-ASSINATURA-DO-CLAUDE.txt) | Assinatura do Claude por OAuth. |
| [04-O-QUE-MUDOU-NA-1-0.md](04-O-QUE-MUDOU-NA-1-0.md) | O que mudou e onde ficou cada coisa na interface nova. |

## Regras que não mudam

- Endereço, usuário, senha e código de autorização são do dono: nunca em print, vídeo ou grupo.
- Acesso ao computador sempre em "Ask every time" no começo.
- Hermes em Docker (Hostinger em 1 clique) conecta por Remote machine, não por SSH.
