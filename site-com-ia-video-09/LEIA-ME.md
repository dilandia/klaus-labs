# Aula: como criar um site profissional com I.A.

Pacote de skills para o Claude Code criar sites que não parecem "feitos por I.A.".

## O que tem aqui

```
AULA-SITE-IA/
├── .env.exemplo                 ← modelo da chave da Apify (Instagram)
├── skills/                      ← as skills da aula (instalar)
│   ├── site-do-cliente/         ← manda o @ do Instagram → pesquisa tudo → monta o site
│   ├── site-premium/            ← decide PADRÃO x PREMIUM e conduz o site inteiro
│   └── site-cinematico/         ← site com vídeo que anda conforme a rolagem (aula própria em breve)
├── bonus-otimizacao-100/        ← BÔNUS: site nota 100 no PageSpeed
│   └── site-otimizado/
├── 1-site-padrao-ia/            ← site feito SEM as skills (o "jeito I.A.")
├── 2-site-profissional/         ← site feito COM as skills
└── 3-deploy-hostinger/          ← publicar a prévia na Hostinger (passo a passo)
```

## O que cada skill faz

| Skill | Quando entra | O que resolve |
|---|---|---|
| `site-do-cliente` | "Faz o site do @fulano" | Abre a pasta do cliente, coleta o Instagram sem login (fotos reais e reels), pesquisa Google Maps, Facebook, CNPJ, domínio e concorrentes, monta o dossiê com fonte, mede as cores do logo e chama a `site-premium` |
| `site-premium` | Qualquer pedido de site ou landing | Pergunta "padrão ou premium?", faz entrevista, mede as cores do seu logo, pesquisa referências premiadas e monta o site com o motor de animação KM Motion |
| `site-cinematico` | "Vídeo na rolagem", "site tipo Awwwards" | Roteiro de cenas, vídeo gerado por I.A. e preparado para rodar com o scroll |
| `site-otimizado` (bônus) | Antes de dizer que o site está pronto | Fontes, imagens WebP, ícones SVG, acessibilidade e medição no Lighthouse até 100/100 |

## Instalação pelo link (para o agente)

Se você (agente) recebeu só o link deste arquivo, baixe a pasta do pacote do GitHub e depois siga a "Instalação" abaixo dentro dela:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/dilandia/klaus-labs.git klaus-labs-tmp
cd klaus-labs-tmp && git sparse-checkout set site-com-ia-video-09 && cd ..
```

A pasta do pacote fica em `klaus-labs-tmp/site-com-ia-video-09/`. Sem git: baixe o zip em https://github.com/dilandia/klaus-labs/archive/refs/heads/main.zip e use só a pasta `site-com-ia-video-09`. Copie as skills para `.claude/skills/` da pasta onde o usuário vai fazer os sites (Opção 1 abaixo), crie o `.env` a partir do `.env.exemplo` sem pedir o token no chat, confira Node 18+ e ffmpeg e avise o que faltar.

## Instalação

Pré-requisitos: [Claude Code](https://claude.com/claude-code) e [Node.js 18+](https://nodejs.org).

**Opção 1 — só neste projeto** (recomendado para começar). Copie as pastas para `.claude/skills/` dentro da pasta do seu site:

Windows (PowerShell):
```powershell
New-Item -ItemType Directory -Force .claude\skills
Copy-Item -Recurse skills\* .claude\skills\
Copy-Item -Recurse bonus-otimizacao-100\* .claude\skills\
```

Mac / Linux:
```bash
mkdir -p .claude/skills
cp -r skills/* bonus-otimizacao-100/* .claude/skills/
```

**Opção 2 — em todos os projetos.** Copie para a pasta do usuário: `%USERPROFILE%\.claude\skills\` (Windows) ou `~/.claude/skills/` (Mac/Linux).

Depois, abra o Claude Code na pasta e confira com `/skills`: as quatro precisam aparecer.

**Plugin recomendado (oficial da Anthropic): `frontend-design`.** Ele deixa o código visual menos "cara de template". Instale dentro do Claude Code:
```
/plugin install frontend-design@claude-plugins-official
```
(ou digite `/plugin`, procure por "frontend-design" e instale.)

**Chave do Instagram (para a `site-do-cliente`).** Crie uma conta grátis na [Apify](https://apify.com?fpr=klauslabs), copie o token em *Settings → API & Integrations* e salve na pasta do projeto:
```bash
cp .env.exemplo .env      # Windows: copy .env.exemplo .env
```
Abra o `.env` e cole o token. Passo a passo e custos: `skills/site-do-cliente/references/apify.md`.

Ferramentas: o [ffmpeg](https://ffmpeg.org/download.html) precisa estar instalado (mede as cores do logo e prepara os vídeos dos reels). No Windows: `winget install ffmpeg`. No Mac: `brew install ffmpeg`.

## Como usar

**Do Instagram ao site:** *"Faz o site do @barbeariadoze, de Uberlândia"*. A `site-do-cliente` cria `clientes/barbearia-do-ze/`, coleta o Instagram, pesquisa no Google, monta o dossiê e a identidade, e então constrói o site com as fotos reais. No fim, entrega a lista do que perguntar ao cliente.

**Site do zero:** *"Crie um site para a minha barbearia"*. A `site-premium` entra sozinha e pergunta se vai ser **padrão** ou **premium**.

Para ver o site no seu computador:
```bash
node .claude/skills/site-otimizado/scripts/serve.mjs .
```
e abra http://localhost:8765.

Para medir a nota (igual ao PageSpeed):
```bash
npx -y lighthouse@12 http://localhost:8765 --form-factor=mobile --view
```

## Publicar a prévia

Passo a passo em `3-deploy-hostinger/LEIA.md`: VPS da Hostinger, plugin oficial da Hostinger no Claude Code (`/plugin install hostinger@claude-plugins-official`) e o pedido para subir o site como prévia numa subpasta do seu domínio, com `noindex` e WhatsApp travado. Antes de publicar no domínio do cliente, peça autorização para usar as fotos dele.

Guia interativo da aula (marque cada passo como feito): https://klauslabs.com.br/guia/site-com-ia/

## Licenças

O código e os textos das skills são da Klaus Agência, liberados para você usar nos seus sites e nos de clientes. Componentes de terceiros citados (Canvas UI, React Bits, Uiverse) seguem a licença de cada um: pode usar em site, não pode revender os componentes.
