---
name: site-premium
description: Decide e conduz a criação de site/landing em DOIS níveis — PADRÃO (rápido, bem feito, identidade da marca) ou PREMIUM (nível Awwwards — entrevista e roteiro de cenas, registro anti-repetição, pesquisa de referências premiadas, DNA medido, conceito próprio, motor de rolagem KM Motion, peça de movimento com vídeo gerado por I.A., verificação rolando a página). Sempre PERGUNTA qual nível antes de começar. Use em qualquer pedido de "site", "landing", "página", "site premium", "site tipo Awwwards", "site que anima quando rola", "scrollytelling", "meu site parece template", "refazer o site", "home institucional".
---

# Site padrão × Site premium

Todo pedido de site começa com a pergunta **"padrão ou premium?"**. Exemplo de premium pronto para estudar: `exemplo-klaus/index.html` (home da Klaus Agência).

## 0. A pergunta (sempre, antes de qualquer coisa)
Se o pedido não disser o nível, pergunte e espere:

```
Esse site vai ser PADRÃO ou PREMIUM?
• Padrão — identidade da marca, rápido no celular, WhatsApp, Google, SEO. Sem mídia gerada por I.A.
• Premium — nível Awwwards: pesquiso referências premiadas, meço o DNA delas e da sua marca, crio um conceito próprio com peça de movimento (vídeo gerado por I.A.), mockups e microinterações. Gasta créditos de geração (estimo antes).
```

## 1. Site PADRÃO
- Identidade do LOGO (cores medidas, nunca a olho: recorte 4×4 px do logo com ffmpeg → hex), fotos REAIS do negócio, reels como vídeo otimizado (nunca print).
- Seções: hero com CTA WhatsApp, serviços, prova (fotos/avaliações), sobre, FAQ, contato/mapa, rodapé.
- **Ícones SVG (Lucide), nunca emoji.** Fonte com personalidade, nunca a do sistema. Cores da marca, nunca roxo/azul genérico de I.A.
- WebP + lazy + width/height. Testar 390 e 360 px sem rolagem lateral.
- Velocidade: tudo da skill `site-otimizado` vale aqui.

## 1b. Negócio local com Google Meu Negócio — OBRIGATÓRIO (padrão e premium)
Site de negócio local sem link do Google e sem pedir avaliação está errado. Todo site de quem tem perfil no Google sai com:
1. **"Avaliar no Google"** — botão de destaque no bloco de contato: `https://search.google.com/local/writereview?placeid=<PLACE_ID>`, com frase curta ("Já foi atendido por nós? A sua avaliação no Google ajuda outras pessoas a nos encontrar.").
2. **"Ver avaliações"** — perfil: `https://www.google.com/maps/place/?q=place_id:<PLACE_ID>`.
3. **"Como chegar"** pelo perfil: `https://www.google.com/maps/dir/?api=1&destination=<Nome+do+negócio>&destination_place_id=<PLACE_ID>`.
4. Os três também no **rodapé**, em todos os idiomas do site.
5. **Endereço igual ao do perfil (NAP):** nome, endereço e telefone do JSON-LD e do texto batem com o Google. Divergência → pergunte qual está certo. JSON-LD: `hasMap` = link do perfil e `sameAs` inclui `https://www.google.com/maps?cid=<CID>`.
6. Não fixe nota nem número de avaliações no texto (desatualiza): o botão leva ao perfil.

**Como achar o PLACE_ID sem API:** abra o link curto do Maps (`curl -sIL <link> | grep -i location`) → a URL tem `!1s0xAAAA:0xBBBB`. O place_id é:
`node -e "const a=BigInt('0xAAAA'),b=BigInt('0xBBBB');const x=Buffer.alloc(20);x[0]=10;x[1]=18;x[2]=9;x.writeBigUInt64LE(a,3);x[11]=17;x.writeBigUInt64LE(b,12);console.log(x.toString('base64url'))"`
O CID é `BigInt('0xBBBB').toString()`. Confira abrindo `https://www.google.com/maps/search/?api=1&query=<Nome>&query_place_id=<PLACE_ID>`.

## 2. Site PREMIUM — processo (detalhe em `references/processo-premium.md`)
1. **Entrevista + BRIEFING.md** (`references/entrevista-e-cenas.md`): as 8 perguntas, uma por vez — referências que NÃO são sites, a frase que o visitante precisa acreditar no fim, O pico e o que só esse negócio tem. Mídia real disponível, o que o cliente AMA e ODEIA visualmente.
1b. **Roteiro de cenas** (mesmo arquivo): 4–7 cenas com o que o visitante vê/sente/passa a acreditar, curva de energia, UM pico e o **movimento-assinatura** do negócio. Aprovar antes de construir.
1c. **Registro anti-repetição** (`references/registro-anti-repeticao.md` + `registro/construcoes.md`): o plano precisa diferir em ≥ 4 de 6 itens de cada site já feito (≥ 5 no mesmo nicho). Se não, muda o plano.
2. **Pesquisa de referências para a TÉCNICA**: Awwwards (Sites of the Day), godly, siteinspire e motionsites.ai (`references/inspiracao-motionsites.md`: só a mecânica, nunca o estilo) → 6–10 referências CONFIRMADAS (url + o que cada uma faz de melhor). Escolher 1 base + 1–2 temperos. Registrar em `pesquisa-awwwards.md` e mostrar antes de construir.
3. **DNA medido**: prints da referência (Playwright) com cookies recusados, cores medidas em cada área (hero, seção alternada, rodapé), leitura do DOM (libs, vídeo, canvas). DNA do cliente = logo + espaço físico. Fundir: cores do CLIENTE + composição/ritmo/efeitos da REFERÊNCIA → `design-dna.json` (exemplo: `exemplo-klaus/dna-klaus.json`).
4. **Conceito + mapa de seções** (aprovado antes de gerar mídia): frase-conceito, 1 elemento-assinatura tirado do logo (na Klaus: a seta "<" do K), par tipográfico (sans display com tracking negativo + serifa itálica só na palavra de destaque), alternância de fundos, lista de seções e a **peça de movimento**.
5. **Peça de movimento** (`references/tecnicas.md`): quadro final gerado por I.A. com o logo como referência, vídeo image-to-video com `start_image` + `end_image`, fundo branco puro para compor com `mix-blend-mode:multiply`. Loop automático (padrão) ou controlado pela rolagem (skill `site-cinematico`). **Custo = aprovação** (saldo + estimativa antes).
   **Sem gerador ou sem crédito:** não pare. A peça de movimento vira o **reels real do cliente** (vídeo leve da skill `site-do-cliente`) + o movimento-assinatura em código (KM Motion, SVG do logo, CSS). Avise em 1 linha que a versão com vídeo gerado fica como upgrade.
6. **Construção**: 1 arquivo HTML + assets (sem framework). Movimento de rolagem com o **motor KM Motion** (`motor/km-motion.js` + `.css`, efeitos por atributo `data-km-*`, manual em `references/motor-km.md`, demonstração em `motor/exemplo.html`): revelações, título palavra por palavra, contagem, cena presa com progresso, trilho horizontal, vídeo na rolagem, fundo que muda, paralaxe, botão magnético. Componentes do kit premium em `references/tecnicas.md`: selo circular girando, card de mídia, cases com mockup de celular e navegador, acordeão de colunas, painéis "tech" escuros, marquee em texto vazado, menu tela cheia, pílula flutuante WhatsApp, cursor "Ver case", marca d'água do logo.
7. **QA** (`references/checklist-qa.md`) + **verificação rolando a página**: `node scripts/verificar-rolagem.mjs <url>` fotografa a rolagem em 1440, 390 e 360 + página inteira com movimento reduzido, e acusa trecho morto, rolagem lateral, erro de console e imagem quebrada. LEIA os prints em ordem. Corrija e rode de novo até limpar.
8. **Prévia + aprovação**; publicar só com ordem. Ao publicar, acrescente a linha no `registro/construcoes.md`.

## Ferramentas no seu computador
Navegador = Playwright (MCP ou `verificar-rolagem.mjs`); medir cores = ffmpeg no logo; servidor local = `serve.mjs` da skill `site-otimizado`; vídeo/imagem = conector de geração (ex.: Higgsfield).

## Componentes de movimento (Canvas UI, React Bits, Uiverse)
Guia + catálogo de 30 peças em `references/componentes-movimento.md` (links oficiais, licenças e como portar para HTML puro). São **tempero**: a peça principal do premium continua sendo a do item 5.
- **Dinamismo:** página nunca é um modelo padrão. Varie os componentes entre páginas e entre clientes.
- 1 peça de movimento forte por seção; `prefers-reduced-motion` sempre; testar 390 px + Safari; Lighthouse antes/depois.
- Pode usar em site de cliente; **não** vender/redistribuir os componentes.

## Regras inegociáveis
- Da referência copiamos EXPERIÊNCIA (ritmo, composição, movimento), nunca logo, textos, fotos ou paleta.
- Nada de número/resultado/prêmio inventado: selo, certificação ou número só entra com fonte do cliente.
- Reels do cliente = vídeo; foto de banco/I.A. só marcada e justificada.
- Créditos de geração: sempre saldo + estimativa + aprovação antes de lote; teste barato primeiro.
- Uma serifa itálica por título; cor de acento do cliente só como acento.
- Antes de entregar: checklist + prints desktop e 390 px.

## Antes de dizer que está pronto
- **Caminho de fonte/imagem absoluto** (`url(/assets/fonts/...)`): em subpágina o relativo dá 404.
- **JSON-LD `FAQPage`** com as mesmas perguntas visíveis na página.
- **Toque:** botão/CTA ≥ 44 px de altura; CTA cabe em 1 linha em 360 px.
- **`og:image`** absoluto, apontando para o domínio final (miniatura no WhatsApp).
- **Tabela larga no celular:** contêiner com `overflow-x:auto` + `tabindex="0"`; nenhuma coluna some em 360 px.
- **Grid sem card órfão** em 1440 e 390.
- **O ar tem que ser o testado:** depois de publicar, rode a verificação de novo na URL real.
