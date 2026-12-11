# Conectar o Hermes da VPS no app do seu PC (e liberar o acesso ao computador)

No Hermes 1.0 o mesmo app enxerga mais de uma máquina. No vídeo, o app Hermes do PC do Diego (Windows) ficou conectado ao Hermes da VPS da Hostinger, e o agente da VPS abriu a pasta Downloads do computador dele.

## Antes de começar

- Hermes 1.0 na VPS (confira com `hermes --version`, arquivo 01).
- O app Hermes Desktop no seu computador. Baixe no site oficial do Hermes Agent (a página de download leva, no Windows, para a Microsoft Store).
- O usuário e a senha de acesso do seu Hermes da VPS (os mesmos que você usa para entrar no painel web dele).

## 1. Pegue o endereço do Hermes da VPS

1. Abra o Hermes da VPS no navegador.
2. Em **Chats**, ao lado de **This device**, clique nos três pontinhos.
3. Copie o endereço que aparece em **Address**.

Esse endereço é só seu. Não publique em print, vídeo ou grupo.

## 2. Adicione a VPS no app do PC

1. No app Hermes do PC: **Settings** > **Machines**.
2. Em **Connection mode** você vê 4 opções: Hermes Cloud, **Remote machine**, Connect via SSH e Local machine.
3. Clique em **Add connection** e escolha **Remote machine** (é a opção certa quando o Hermes roda dentro do Docker da VPS, como na Hostinger em 1 clique).
4. Dê um nome (no vídeo: "Vps Hostinger") e cole o endereço do passo 1.
5. Clique em **Sign in**. Abre a tela da Nous Research: digite o usuário e a senha do seu Hermes da VPS.
6. Apareceu conectado? Clique em **Save connection**.

Em **Saved connections** ficam as duas máquinas: **This device** (seu PC) e a VPS, cada uma com o seu agente e o selo CONNECTED. Quando sair atualização, o botão **Update all instances** atualiza todas.

## 3. Libere o acesso ao seu computador

Ainda em **Settings** > **Machines**, desça até **Your computer** > **Execution on this computer**.

- Vem **desativado**.
- Escolha **Ask every time** (o agente pergunta antes de cada acesso).

A partir daí, um agente que roda em outro lugar (a VPS, por exemplo) pode rodar comandos, ler e editar arquivos e usar apps neste computador, sempre pedindo a sua autorização.

## 4. O teste do vídeo

1. Antes, ligue a sua assinatura do Claude no Hermes da VPS (arquivo 03). No vídeo, a primeira mensagem deu erro de crédito do provedor que veio na VPS, e foi por isso que ele conectou o Claude.
2. Na conversa com o agente da VPS, peça: "Você consegue acessar minha pasta Downloads? Lá tem uma pasta chamada Hermes aula."
3. O app mostra que o comando está rodando no seu PC e pergunta no chat se você autoriza. Clique em **autorizar**.
4. O agente lista o que tem na pasta (no vídeo: um PDF e uma imagem) e pergunta se você quer que ele leia o PDF.

A mesma conversa aparece no app do PC e no Hermes da VPS: é o mesmo agente.
