[![CRM para WhatsApp com IA de graça na sua VPS](../imagens/deskcomm-crm-video-10.jpg)](https://klauslabs.com.br/guia/crm-whatsapp/)

# CRM para WhatsApp com IA de graça na sua VPS

**Um CRM com WhatsApp e agente de IA rodando no seu próprio servidor.** Você contrata uma VPS, aponta um domínio e instala o DeskcommCRM com um comando, ou deixa o Claude Code instalar conversando com você. O banco de dados (Supabase) roda dentro da própria VPS: sem conta no Supabase, sem token e sem limite de plano grátis. Depois é entrar no CRM, fechar o cadastro, conectar o WhatsApp pelo QR code, ligar o agente de IA e agendar o backup diário.

O DeskcommCRM é um projeto open source (licença MIT) de **Rafael Melgaço** e comunidade: [github.com/melgarafael/DeskcommCRM](https://github.com/melgarafael/DeskcommCRM). Este material é da Klaus Labs e usa o instalador oficial do projeto (`ubuntu-production-installer.sh`), que coloca o Supabase dentro da VPS.

O CRM é gratuito. Você paga a VPS, o domínio e o uso da IA.

Feito por **Diego Ramos**, especialista em inteligência artificial e desenvolvedor de agentes, dono do canal [@diegorgo no YouTube](https://www.youtube.com/channel/UCHXHRdd6Sp3Cd7poovCBbew) e fundador da Klaus Agência, uma agência de marketing que opera com IA. É o material da [aula no YouTube](https://youtu.be/5nBVVTzzSYc).

Aula completa: https://youtu.be/5nBVVTzzSYc

## O jeito mais fácil: o guia interativo

**[klauslabs.com.br/guia/crm-whatsapp](https://klauslabs.com.br/guia/crm-whatsapp/)**: os 9 passos da aula na ordem. Você preenche o endereço do CRM e o seu e-mail uma vez e os comandos já saem prontos, com botão de copiar, caixinha para marcar o que já fez e uma tabela com os erros mais comuns. Também está aqui como arquivo: [guia-deskcomm-crm-na-hostinger.html](guia-deskcomm-crm-na-hostinger.html).

## Você vai precisar de

- **Uma VPS com 8 GB de RAM e Ubuntu 24.04 puro**, sem painel e sem aplicativo. Na Hostinger é o plano KVM 2 ([link de indicação com 20% de desconto na primeira compra](https://www.hostinger.com/br?REFERRALCODE=OX4DIEGOR8B5)). Com o banco dentro da VPS, 4 GB é o mínimo e fica apertado. Serve VPS de outra empresa, desde que tenha Ubuntu e 8 GB.
- **Um domínio seu.** Pode ser um subdomínio, como `crm.suaempresa.com.br`.
- **Um celular com o número de WhatsApp** que vai atender, para ler o QR code.
- **Uma chave de IA** (OpenRouter, Anthropic ou OpenAI). Só precisa no passo 8, depois do CRM no ar.
- Opcional: **[Claude Code](https://claude.com/claude-code)** com assinatura Pro ou Max, se quiser que o Claude faça a instalação. Sem assinatura, use o comando pronto (arquivo 03).

## Os arquivos, na ordem da aula

| # | Arquivo | Onde usar |
|---|---|---|
| 1 | [01-COMANDO-INSTALAR-CLAUDE-CODE.sh](01-COMANDO-INSTALAR-CLAUDE-CODE.sh) | Terminal da VPS, passo 4, no caminho com o Claude. Instala o Claude Code e abre. No login, ele mostra um link: abra no seu navegador, autorize e cole o código de volta no terminal. |
| 2 | [02-PEDIDO-PARA-O-CLAUDE-CODE.txt](02-PEDIDO-PARA-O-CLAUDE-CODE.txt) | Dentro do Claude Code, na VPS. É o pedido para ele instalar o CRM com o Supabase dentro da VPS. Troque `crm.suaempresa.com.br` e `voce@suaempresa.com.br` pelos seus antes de colar. |
| 3 | [03-COMANDO-INSTALAR-SEM-O-CLAUDE.sh](03-COMANDO-INSTALAR-SEM-O-CLAUDE.sh) | Terminal da VPS, passo 4, no caminho sem o Claude. Troque o domínio e o e-mail nas linhas `DOMINIO=` e `EMAIL=` e cole o bloco inteiro. Ele confere o DNS, baixa o projeto, instala o Docker, sobe o Supabase, gera as senhas, tira o certificado HTTPS e mostra o quadro SEU ACESSO. |
| 4 | [04-COMANDO-FECHAR-CADASTRO.sh](04-COMANDO-FECHAR-CADASTRO.sh) | Terminal da VPS, passo 6, **depois** de escolher "só convite" em `/admin/cadastro` no CRM. É ele que leva a escolha até o Supabase. |
| 5 | [05-COMANDO-BACKUP-DIARIO.sh](05-COMANDO-BACKUP-DIARIO.sh) | Terminal da VPS, passo 9. Faz um backup agora e agenda um todo dia às 3h (banco, arquivos anexados e sessão do WhatsApp). Guarda os 14 últimos. |
| 6 | [06-COMANDOS-DO-DIA-A-DIA.txt](06-COMANDOS-DO-DIA-A-DIA.txt) | Para depois: ver a senha de novo, conferir se está tudo de pé, atualizar, backup na hora, trocar senha esquecida, perdi o celular da verificação em duas etapas e levar a cópia do backup para o seu computador. |
| 7 | [agente-atendimento-simples.md](agente-atendimento-simples.md) | Passo 8. Modelo de agente de atendimento para colar no CRM, em Agentes de IA, agente novo. Você troca o que está entre [COLCHETES] pelas informações do seu negócio. Traz um exemplo fictício preenchido e 5 testes para fazer antes de colocar na frente de cliente. |
| 8 | [guia-deskcomm-crm-na-hostinger.html](guia-deskcomm-crm-na-hostinger.html) | O guia interativo da aula (o mesmo do link acima). Baixe e abra no navegador. |
| 9 | [LEIA-ME.md](LEIA-ME.md) | O resumo para mandar ao seu agente: o que é, o que precisa, a ordem dos passos e o que cada arquivo faz. |

> No passo 4 você escolhe um caminho só: arquivos 01 e 02 (com o Claude Code) **ou** arquivo 03 (sem o Claude). Os dois chegam no mesmo lugar.

Os marcadores são os mesmos do guia: `crm.suaempresa.com.br` (o endereço do CRM, sem https://), `voce@suaempresa.com.br` (o seu e-mail, que vira o login do administrador) e `SEU_IP` (o IP da VPS).

## Avisos antes de começar

- **WhatsApp por QR code pode sofrer bloqueio.** Comece com um número que não seja o seu principal.
- **O cadastro nasce aberto.** Recém-instalado, qualquer pessoa que abrir o seu endereço consegue criar uma conta. Feche no passo 6 do guia (arquivo 04).
- **Não apague a pasta `.runtime`.** O banco e os arquivos ficam em `/root/deskcommcrm/.runtime`. Apagar essa pasta, ou reinstalar o sistema operacional da VPS pelo painel, apaga o CRM inteiro.
- **Ligue o backup diário** (passo 9, arquivo 05) e leve uma cópia para o seu computador uma vez por semana. Se a VPS sumir, o backup que está nela some junto.
- **Na Cloudflare, nuvem cinza** (Somente DNS) até o CRM estar no ar. Com a nuvem laranja o cadeado do HTTPS não sai.

## Sem baixar nada

Mande para o seu agente (Claude Code, OpenBot, Hermes) o link do resumo e peça para ele ler:

`https://raw.githubusercontent.com/dilandia/klaus-labs/main/deskcomm-crm-video-10/LEIA-ME.md`

## Comunidade gratuita

Na comunidade gratuita você recebe o material de cada vídeo do canal, as aulas de instalação passo a passo e um espaço para tirar dúvidas. Travou em algum passo? Mande o print do terminal lá.

**Entrar:** https://klauslabs.com.br/grupo

## Klaus Labs PRO

Para quem quer ir além do grátis: a biblioteca de agentes e skills prontas para usar, times de agentes explicados passo a passo e conteúdo novo toda semana.

**Planos:** https://klauslabs.com.br

---
Criado por Diego Ramos · [@diegorgo no YouTube](https://www.youtube.com/channel/UCHXHRdd6Sp3Cd7poovCBbew) · [Comunidade gratuita](https://klauslabs.com.br/grupo) · [Klaus Labs PRO](https://klauslabs.com.br)
