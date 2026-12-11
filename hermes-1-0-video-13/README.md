[![Hermes Agent 1.0: comandos e passo a passo da aula](../imagens/hermes-1-0-video-13.jpg)](#os-arquivos)

# Hermes Agent 1.0: liguei a VPS no meu computador

**O Hermes saiu do beta.** Na versão 1.0 o mesmo agente roda no seu PC, na VPS e na nuvem, o agente da VPS pode mexer no seu computador (com a sua permissão), gasta cerca de 15% menos token e atualiza bem mais rápido.

Nesta pasta estão os comandos para ver a versão e atualizar, o passo a passo para conectar o Hermes da VPS no app do seu PC e liberar o acesso ao computador, os comandos para ligar a sua assinatura do Claude por OAuth e o resumo do que mudou na 1.0.

Feito por **Diego Ramos**, especialista em inteligência artificial e desenvolvedor de agentes, dono do canal [@diegorgo no YouTube](https://www.youtube.com/channel/UCHXHRdd6Sp3Cd7poovCBbew) e fundador da Klaus Agência, uma agência de marketing que opera com IA. É o material da [aula no YouTube](https://youtu.be/K_7TfiIfcAI).

Aula completa: https://youtu.be/K_7TfiIfcAI

## O que você monta

1. Confere a versão do seu Hermes e atualiza para a 1.0.
2. Conecta o Hermes da VPS no app Hermes do seu computador (Remote machine).
3. Libera o agente para usar o seu computador, sempre perguntando antes.
4. Liga a sua assinatura do Claude no Hermes da VPS.
5. Pede ao agente da VPS para abrir a pasta Downloads do seu PC e autoriza no chat.

## Você vai precisar de

- **O Hermes Agent numa VPS.** No vídeo é a VPS da Hostinger com o Hermes instalado em 1 clique (o Diego recomenda o plano KVM 2; na compra, escolha o Hermes Agent em sistema operacional). Ele já vem na 1.0. [VPS da Hostinger que o Diego usa](https://www.hostg.xyz/aff_c?offer_id=815&aff_id=247810&aff_sub=v13-hermes-1&url=https%3A%2F%2Fwww.hostinger.com%2Fbr%2Fservidor-vps%3Futm_medium%3Daffiliate%26utm_source%3Daff247810%26utm_campaign%3D815%26session%3D%7Btransaction_id%7D).
- **O app Hermes Desktop** no seu computador (site oficial do Hermes Agent; no Windows, pela Microsoft Store).
- **Uma assinatura do Claude** (Pro ou Max) para ligar por OAuth. Ou outro provedor de IA que você já use.
- Ainda não tem o Hermes na VPS? Instalação completa do zero: https://youtu.be/V0pm5IpM4II

## Os arquivos

| # | Arquivo | Para que serve |
|---|---|---|
| 1 | [01-COMANDOS-VERSAO-E-ATUALIZAR.txt](01-COMANDOS-VERSAO-E-ATUALIZAR.txt) | **Ver a versão e atualizar**: `hermes --version`, `hermes update --check` e `hermes update`. |
| 2 | [02-CONECTAR-A-VPS-NO-APP-DO-PC.md](02-CONECTAR-A-VPS-NO-APP-DO-PC.md) | **Ligar a VPS no app do PC** por Remote machine, liberar a execução no computador (Ask every time) e o teste da pasta Downloads. |
| 3 | [03-LIGAR-A-ASSINATURA-DO-CLAUDE.txt](03-LIGAR-A-ASSINATURA-DO-CLAUDE.txt) | **Assinatura do Claude por OAuth**: `hermes auth add anthropic --type oauth` e `hermes auth list anthropic`. |
| 4 | [04-O-QUE-MUDOU-NA-1-0.md](04-O-QUE-MUDOU-NA-1-0.md) | **O que mudou na 1.0** e onde ficou cada coisa na interface nova. |
| 5 | [LEIA-ME.md](LEIA-ME.md) | O resumo para mandar ao seu agente. |

## Os comandos do vídeo

No terminal da VPS (na Hostinger: painel da VPS > App terminal):

```bash
hermes --version                          # ver a versão
hermes update --check                     # ver se tem atualização
hermes update                             # atualizar para a 1.0
hermes auth add anthropic --type oauth    # ligar a assinatura do Claude
hermes auth list anthropic                # conferir se ficou conectado
```

## A ordem certa

1. Confira a versão (arquivo 01). Na Hostinger em 1 clique já vem na 1.0.
2. Ligue a assinatura do Claude na VPS (arquivo 03) e mande um "olá" para testar.
3. Conecte a VPS no app do PC e libere o acesso ao computador (arquivo 02).
4. Peça ao agente da VPS para abrir a sua pasta Downloads e autorize no chat.

## Avisos

- **O endereço, o usuário e a senha do seu Hermes são só seus.** Não mostre em print, vídeo ou grupo. O código de autorização do Claude também.
- **O acesso ao computador vem desligado.** Deixe em "Ask every time": o agente pede autorização antes de cada acesso.
- **Remote machine, não SSH.** Na Hostinger em 1 clique o Hermes roda dentro do Docker; por isso o vídeo usa Remote machine.

## Sem baixar nada

Mande para o seu agente o link do resumo e peça para ele ler:

`https://raw.githubusercontent.com/dilandia/klaus-labs/main/hermes-1-0-video-13/LEIA-ME.md`

## Comunidade gratuita

Na comunidade gratuita você recebe o material de cada vídeo do canal, as aulas passo a passo e um espaço para tirar dúvidas. Conectou o seu Hermes? Mostre lá. Travou? Mande o print.

**Entrar:** https://klauslabs.com.br/grupo

## Klaus Labs PRO

Para quem quer ir além do grátis: a biblioteca de agentes e skills prontas para usar, times de agentes explicados passo a passo e conteúdo novo toda semana.

**Planos:** https://klauslabs.com.br

---
Criado por Diego Ramos · [@diegorgo no YouTube](https://www.youtube.com/channel/UCHXHRdd6Sp3Cd7poovCBbew) · [Comunidade gratuita](https://klauslabs.com.br/grupo) · [Klaus Labs PRO](https://klauslabs.com.br)
