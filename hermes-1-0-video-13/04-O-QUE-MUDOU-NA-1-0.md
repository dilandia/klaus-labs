# O que mudou no Hermes Agent 1.0

Resumo do que o Diego mostrou no vídeo, a partir do anúncio oficial da Nous Research (8 de dezembro de 2026): o Hermes saiu do beta, e a própria Nous chamou de a maior reformulação do projeto.

## As mudanças

1. **O mesmo agente em vários lugares.** Um app só: no seu computador, no Webapp, na VPS e na nuvem da própria Nous (Hermes Cloud), tudo conectado. Antes, o Hermes da VPS ficava preso dentro da VPS, sem ligação com o seu computador. Para o Diego, é a mudança mais importante.
2. **Agentes conversando em grupo.** Você junta os seus agentes num grupo e conversa com agentes de máquinas diferentes, como o OpenBot já fazia. O Hermes ainda não tem app de celular nativo.
3. **Levar o agente para a nuvem sem recomeçar.** Dá para tirar o agente do PC e levar para uma VPS ou para a nuvem sem começar do zero. Ficou mais fácil criar subagentes sem derrubar o que está rodando: ele termina a tarefa antes de reiniciar.
4. **O agente mexe no seu computador, com a sua permissão.** Ele pode entrar na sua pasta Downloads, pegar ou ler um arquivo, ver o que você está construindo e organizar pastas. A configuração vem desativada e ele pergunta antes (ver arquivo 02).
5. **Menos gasto de token.** A Nous mudou a forma de guardar cache e de enviar o prompt a cada mensagem: cerca de 15% a menos de tokens.
6. **Atualização mais rápida.** Segundo a Nous, até 50 vezes mais rápida; o app e a instalação ficaram mais rápidos.
7. **Interface nova** no Desktop e no Webapp.

## Onde ficou cada coisa na interface nova

| O que era | Onde está agora |
|---|---|
| Sessões e chats | **Chats** |
| Perfis dos agentes (profiles) | **Agents** |
| Artefatos e biblioteca | **Library** |
| Cron jobs e rotinas | **Routines** (juntos) |
| Gateways e máquinas | **This device** e **Settings > Machines** |
| Provedores e chaves de IA | **Settings > Providers & Keys** |

Na primeira vez que você abre a 1.0, o Hermes mostra uma tela de boas-vindas com o que mudou e pergunta se você quer voltar para a versão clássica.

## Os 3 caminhos para usar o Hermes

1. **Grátis no seu PC:** baixe no site do Hermes e use.
2. **Na VPS (o que o Diego usa e recomenda):** fica ligado 24 horas sem deixar o seu computador ligado, e agora você conecta o app do PC direto nela. Na Hostinger é instalação em 1 clique (o Diego recomenda o plano KVM 2).
3. **Plano pago** dentro do portal da Nous (Hermes Cloud).

Largou o Hermes porque achou a interface difícil ou porque gastava muito token? Na visão do Diego, é a hora de voltar.
