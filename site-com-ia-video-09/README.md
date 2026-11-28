[![Site com I.A.: do @ do Instagram ao site pronto](../imagens/site-com-ia-video-09.jpg)](https://klauslabs.com.br/guia/site-com-ia/)

# Site com I.A.: do @ do Instagram ao site pronto

**Um site profissional para o seu cliente a partir do @ do Instagram dele.** Você instala este pacote de skills no Claude Code, manda o @ (ou o nome do negócio e a cidade) e o agente faz o resto: coleta o Instagram com as fotos reais e os reels, pesquisa o Google Maps, o CNPJ, o domínio e os concorrentes, monta um dossiê com fonte, mede as cores do logo, constrói o site (padrão ou premium), otimiza até 97 a 100 no PageSpeed e publica uma prévia na Hostinger para você mostrar ao cliente.

Nada de site genérico com emoji e roxo de I.A.: sai com a cor, as fotos, o endereço, o horário e os botões do Google do próprio cliente, e uma chamada para o WhatsApp no fim. É assim que a Klaus Agência faz prospecção ativa: manda um site demonstrativo para quem não tem site ou tem um site ruim.

Feito por **Diego Ramos**, especialista em inteligência artificial e desenvolvedor de agentes, dono do canal [@diegorgo no YouTube](https://www.youtube.com/channel/UCHXHRdd6Sp3Cd7poovCBbew) e fundador da Klaus Agência, uma agência de marketing que opera com IA. As skills são as mesmas que a agência usa nos sites dos clientes.

## O jeito mais fácil: o guia interativo

**[klauslabs.com.br/guia/site-com-ia](https://klauslabs.com.br/guia/site-com-ia/)**: os 10 passos da aula na ordem, com botão de copiar em cada comando e prompt, caixinha para marcar o que já fez e uma tabela com os erros mais comuns. Também está aqui como arquivo: [guia-site-com-ia.html](guia-site-com-ia.html).

## O que cada skill faz

| Skill | Quando entra | O que entrega |
|---|---|---|
| [site-do-cliente](skills/site-do-cliente) | "Faz o site do @fulano, de Cidade" | Abre a pasta do cliente, coleta o Instagram sem login (via Apify), pesquisa Google Maps, Facebook, CNPJ, domínio e concorrentes, monta o dossiê com fonte de cada dado, mede as cores do logo, escolhe as fotos reais e chama a `site-premium`. No fim, a lista do que perguntar ao cliente. |
| [site-premium](skills/site-premium) | Qualquer pedido de site ou landing page | Pergunta "padrão ou premium?". O padrão é rápido, focado em WhatsApp e Google. O premium faz entrevista, roteiro de cenas, pesquisa de referências premiadas (Awwwards) e monta o site com o motor de movimento na rolagem KM Motion. |
| [site-cinematico](skills/site-cinematico) | "Vídeo na rolagem", "site tipo Awwwards" | Site com vídeo que anda conforme a pessoa rola a página: roteiro de cenas, vídeo gerado por I.A. e preparado para o scroll. Vai ter aula própria. |
| [site-otimizado](bonus-otimizacao-100/site-otimizado) (bônus) | Antes de dizer que o site está pronto | Fontes no próprio site, imagens WebP, ícones SVG, acessibilidade sem erro e medição no Lighthouse até 100/100. |

## Como usar sem baixar nada

Abra o Claude Code numa pasta vazia e mande:

> Instale como skills os arquivos deste link: https://raw.githubusercontent.com/dilandia/klaus-labs/main/site-com-ia-video-09/LEIA-ME.md

O agente lê o [LEIA-ME.md](LEIA-ME.md), baixa esta pasta, instala as 4 skills e diz o que falta no seu computador.

Prefere baixar? Clone só esta pasta:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/dilandia/klaus-labs.git
cd klaus-labs
git sparse-checkout set site-com-ia-video-09
```

Depois abra a pasta `site-com-ia-video-09` no Claude Code e mande: *"Instale esse pacote de skills e aprenda com tudo que está nessa pasta. Vamos fazer um site para um cliente demonstrativo."*

## Você vai precisar de

- **[Claude Code](https://claude.com/claude-code)** (app ou terminal) com uma assinatura do Claude.
- **[Node.js 18+](https://nodejs.org)** e **ffmpeg** (`winget install ffmpeg` no Windows, `brew install ffmpeg` no Mac).
- **Conta grátis na [Apify](https://apify.com?fpr=klauslabs)**: o token vai no arquivo `.env` (modelo em [.env.exemplo](.env.exemplo)). É o que deixa o agente ler o Instagram público sem login.
- **Plugin oficial `frontend-design`**: `/plugin install frontend-design@claude-plugins-official`
- Para publicar: uma **VPS na Hostinger** (a aula usa a KVM 2, [link com 20% de desconto na primeira compra](https://www.hostinger.com/br?REFERRALCODE=OX4DIEGOR8B5)), um domínio seu e o plugin oficial da Hostinger (`/plugin install hostinger@claude-plugins-official`). Passo a passo em [3-deploy-hostinger/LEIA.md](3-deploy-hostinger/LEIA.md).

## Os arquivos

| Arquivo ou pasta | Para que serve |
|---|---|
| [LEIA-ME.md](LEIA-ME.md) | Instalação completa (manual e pelo link) e como usar. É o link para mandar ao agente. |
| [skills/](skills) | As 3 skills da aula: `site-do-cliente`, `site-premium` e `site-cinematico`. |
| [bonus-otimizacao-100/](bonus-otimizacao-100) | Bônus: a skill `site-otimizado`, para o site chegar a 100 no PageSpeed. |
| [.env.exemplo](.env.exemplo) | Modelo do `.env` com o token da Apify. Copie para `.env` e cole o seu. |
| [1-site-padrao-ia/](1-site-padrao-ia) | Onde fica o site feito sem as skills, para comparar. |
| [2-site-profissional/](2-site-profissional) | Onde fica o site feito com as skills. |
| [3-deploy-hostinger/](3-deploy-hostinger) | Passo a passo para publicar a prévia na Hostinger. |
| [guia-site-com-ia.html](guia-site-com-ia.html) | O guia interativo da aula (o mesmo do link acima). |

> Fotos do cliente são do cliente: a prévia sai com `noindex` (fora do Google) e WhatsApp travado. Antes de publicar no domínio dele, peça autorização para usar as fotos.

## Comunidade gratuita

Na comunidade gratuita você recebe o material de cada vídeo do canal, as aulas de instalação passo a passo e um espaço para tirar dúvidas e mostrar o site que montou.

**Entrar:** https://klauslabs.com.br/grupo

## Klaus Labs PRO

Para quem quer ir além do grátis: a biblioteca de agentes e skills prontas para usar, times de agentes explicados passo a passo e conteúdo novo toda semana.

**Planos:** https://klauslabs.com.br

---
Criado por Diego Ramos · [@diegorgo no YouTube](https://www.youtube.com/channel/UCHXHRdd6Sp3Cd7poovCBbew) · [Comunidade gratuita](https://klauslabs.com.br/grupo) · [Klaus Labs PRO](https://klauslabs.com.br)
