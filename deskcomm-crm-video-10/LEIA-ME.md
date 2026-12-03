# Aula: CRM para WhatsApp com IA de graça na sua VPS

Material para instalar o DeskcommCRM, um CRM open source com WhatsApp e agente de IA, numa VPS da Hostinger, com o banco de dados (Supabase) rodando dentro da própria VPS.

O DeskcommCRM é um projeto open source (licença MIT) de Rafael Melgaço e comunidade: https://github.com/melgarafael/DeskcommCRM. Este material é da Klaus Labs e usa o instalador oficial do projeto (`ubuntu-production-installer.sh`).

O CRM é gratuito. Paga-se a VPS, o domínio e o uso da IA.

## O que tem aqui

```
deskcomm-crm-video-10/
├── 01-COMANDO-INSTALAR-CLAUDE-CODE.sh      ← instala o Claude Code na VPS e abre
├── 02-PEDIDO-PARA-O-CLAUDE-CODE.txt        ← o pedido para o Claude Code instalar o CRM
├── 03-COMANDO-INSTALAR-SEM-O-CLAUDE.sh     ← a instalação em um comando, sem o Claude
├── 04-COMANDO-FECHAR-CADASTRO.sh           ← leva o "só convite" até o Supabase (passo 6)
├── 05-COMANDO-BACKUP-DIARIO.sh             ← backup agora e todo dia às 3h (passo 9)
├── 06-COMANDOS-DO-DIA-A-DIA.txt            ← conferir, atualizar, backup, senha, cópia do backup
├── agente-atendimento-simples.md           ← modelo de agente de atendimento para colar no CRM
└── guia-deskcomm-crm-na-hostinger.html     ← o guia interativo da aula, com os 9 passos
```

Guia interativo no ar (preenche os comandos com o domínio e o e-mail e marca cada passo como feito): https://klauslabs.com.br/guia/crm-whatsapp/

## O que precisa

- VPS com 8 GB de RAM e Ubuntu 24.04 puro, sem painel e sem aplicativo. Na Hostinger é o plano KVM 2. Com o banco dentro da VPS, 4 GB é o mínimo e fica apertado. Link de indicação com 20% de desconto na primeira compra: https://www.hostinger.com/br?REFERRALCODE=OX4DIEGOR8B5
- Um domínio, que pode ser um subdomínio como `crm.suaempresa.com.br`.
- Um celular com o número de WhatsApp que vai atender, para ler o QR code.
- Uma chave de IA (OpenRouter, Anthropic ou OpenAI). Só no passo 8, depois do CRM no ar.
- Opcional: Claude Code (https://claude.com/claude-code) com assinatura Pro ou Max, para o Claude fazer a instalação. Sem assinatura, usa-se o comando pronto do arquivo 03.

## Os marcadores para trocar

Os arquivos usam os mesmos marcadores do guia. Troque antes de colar:

| Marcador | Trocar por |
|---|---|
| `crm.suaempresa.com.br` | O endereço do CRM, sem https:// |
| `voce@suaempresa.com.br` | O e-mail do dono, que vira o login do administrador |
| `SEU_IP` | O IP da VPS |

O arquivo 03 para sozinho com a mensagem "PARE" se o domínio e o e-mail não forem trocados.

## A ordem dos passos

1. **Contratar a VPS.** KVM 2, Ubuntu 24.04 puro. Guardar a senha do root e anotar o IP.
2. **Apontar o domínio para a VPS.** Registro tipo A, nome `crm` (ou `@` no domínio principal), valor o IP da VPS. Na Cloudflare, nuvem cinza (Somente DNS) até o CRM estar no ar: com a nuvem laranja o cadeado do HTTPS não sai.
3. **Abrir o terminal da VPS.** Pelo Terminal do navegador no painel da Hostinger, ou com `ssh root@SEU_IP` no computador.
4. **Instalar.** Um caminho só:
   - Com o Claude Code: colar o arquivo 01 no terminal, fazer o login (ele mostra um link, a pessoa abre no navegador, autoriza e cola o código de volta) e colar o pedido do arquivo 02 com o domínio e o e-mail trocados.
   - Sem o Claude: trocar o domínio e o e-mail nas linhas `DOMINIO=` e `EMAIL=` do arquivo 03 e colar o bloco inteiro. Se a conexão cair no meio, entrar de novo e rodar `bash /root/instalar-crm.sh`: ele continua de onde parou e não apaga nada.
   
   Pronto quando aparece o quadro SEU ACESSO com endereço, e-mail e senha.
5. **Entrar no CRM.** Abrir `https://` mais o domínio, entrar com o e-mail e a senha do quadro e seguir o onboarding.
6. **Fechar o cadastro.** Recém-instalado, qualquer pessoa que abrir o endereço consegue criar uma conta. Abrir `/admin/cadastro` no CRM, escolher "só convite", salvar e depois rodar o arquivo 04 na VPS.
7. **Conectar o WhatsApp.** Abrir a área do WhatsApp no CRM e ler o QR code pelo celular (WhatsApp › Aparelhos conectados › Conectar um aparelho).
8. **Ligar o agente de IA.** Cadastrar a chave em IA › Credenciais e criar o agente. O `agente-atendimento-simples.md` é um modelo para preencher e colar.
9. **Ligar o backup diário.** Rodar o arquivo 05 na VPS. Uma vez por semana, levar uma cópia para o computador (último comando do arquivo 06).

## O que cada arquivo faz

| Arquivo | O que faz |
|---|---|
| `01-COMANDO-INSTALAR-CLAUDE-CODE.sh` | Instala o Claude Code na VPS, coloca no PATH e abre. |
| `02-PEDIDO-PARA-O-CLAUDE-CODE.txt` | O pedido para colar no Claude Code: instalar o DeskcommCRM com o Supabase dentro da VPS seguindo o guia do próprio repositório, conferir memória, disco e DNS antes, liberar a porta do SSH, a 80 e a 443 no firewall, nunca apagar a pasta `.runtime` e mostrar o acesso no fim. |
| `03-COMANDO-INSTALAR-SEM-O-CLAUDE.sh` | Cria e roda `/root/instalar-crm.sh`: confere se o domínio aponta para a VPS, baixa o projeto, cria o login do administrador, instala Docker, Supabase e o CRM pelo instalador oficial e mostra o quadro SEU ACESSO. |
| `04-COMANDO-FECHAR-CADASTRO.sh` | Roda o `update.sh` do projeto, que leva a escolha "só convite" até o Supabase. |
| `05-COMANDO-BACKUP-DIARIO.sh` | Faz um backup na hora e agenda um todo dia às 3h (banco, arquivos anexados e sessão do WhatsApp). Guarda os 14 últimos. |
| `06-COMANDOS-DO-DIA-A-DIA.txt` | Ver a senha do administrador de novo, conferir se está tudo de pé, atualizar, backup na hora, trocar senha esquecida, perdi o celular da verificação em duas etapas e copiar o backup para o computador. |
| `agente-atendimento-simples.md` | Modelo de agente de atendimento para o WhatsApp: nome, descrição, prompt com [COLCHETES] para trocar, um exemplo fictício preenchido, como colar no CRM e 5 testes para fazer antes de atender cliente. |
| `guia-deskcomm-crm-na-hostinger.html` | O guia interativo: os 9 passos, os comandos com botão de copiar, a tabela de erros e as perguntas mais comuns. |

## Se você (agente) recebeu só o link deste arquivo

Os arquivos ficam em `https://raw.githubusercontent.com/dilandia/klaus-labs/main/deskcomm-crm-video-10/` mais o nome do arquivo. Por exemplo, o pedido de instalação:

`https://raw.githubusercontent.com/dilandia/klaus-labs/main/deskcomm-crm-video-10/02-PEDIDO-PARA-O-CLAUDE-CODE.txt`

- Se você está rodando dentro da VPS, peça ao usuário o domínio e o e-mail do administrador, leia o arquivo 02 e siga o que ele pede.
- Se você está no computador do usuário, conduza pelos 9 passos acima, um de cada vez, e entregue os comandos já com o domínio e o e-mail dele.
- Não peça senha no chat. A senha do administrador é gerada na instalação e aparece no quadro SEU ACESSO.
- Use só os comandos destes arquivos e do guia. Se aparecer um erro, procure primeiro na tabela "Deu erro? Procure aqui" do guia.

## Avisos

- WhatsApp por QR code pode sofrer bloqueio. Começar com um número que não seja o principal.
- O cadastro nasce aberto. Fechar no passo 6.
- Não apagar a pasta `/root/deskcommcrm/.runtime`: o banco e os arquivos ficam nela. Reinstalar o sistema operacional da VPS pelo painel também apaga o CRM inteiro.
- Ligar o backup diário (passo 9) e levar a cópia para o computador. Se a VPS sumir, o backup que está nela some junto.
- Na Cloudflare, nuvem cinza até o CRM estar no ar.

Dúvidas e prints de erro: comunidade gratuita do Klaus Labs, https://klauslabs.com.br/grupo
