# Processo do site PREMIUM (passo a passo)

Caso de origem: home nova da KLAUS (02/10/2026) — referência principal moremedia.at (+ toque neutomni.com), pesquisa Awwwards (Every Day®, 14islands, Heights, Cuberto, Locomotive, Zajno…), vídeo de fita formando o K na Higgsfield. Prévia: https://klausagencia.com.br/previa/nova-home/ · código: `../exemplo-klaus/index.html`.

## 1. Briefing (BRIEFING.md na pasta do cliente)
- Objetivo (lead WhatsApp / agendamento / venda), público, cidade/países, idiomas.
- Serviços/produtos e o que vender primeiro.
- Mídia REAL: Instagram (skill `instagram-publico` — fotos + VÍDEOS dos reels), fotos do espaço físico, logo em PNG/vetor.
- Gosto do cliente: 2–3 sites que ama e o que odeia. Se o usuário mandar referência ("quero bem semelhante a X"), ela vira a BASE.
- Pendências viram perguntas na tarefa (nunca inventar).

## 2. Pesquisa Awwwards (obrigatória no premium)
1. `navegador` → https://www.awwwards.com/websites/ (filtros: categoria do cliente; "Sites of the Day"; coleção clean/minimal ou dark conforme a marca). Também valem godly.website e siteinspire.
2. Abrir 10–15 candidatos, confirmar que o site EXISTE e carrega (print). Para cada um: url, prêmio/data, paleta, o que faz de MELHOR (1 seção/efeito específico), libs (eval: `!!window.gsap`, `!!window.THREE`, nº de `<canvas>`, `<video>`).
3. Escolher 1 BASE (estrutura + ritmo) + 1–2 TEMPEROS (um efeito/um detalhe tipográfico).
4. Registrar `02-pesquisa/pesquisa-awwwards.md` e mostrar ao usuário (prints) antes de construir.
5. Evitar: WebGL/Three pesado, preloader longo, scroll-jacking no celular, vídeo de scrub pesado, cursor/hover como ÚNICO caminho para informação.

## 3. DNA medido (skill design-dna)
- Prints da referência 1440x900 em 5–7 alturas + 390x844; **recusar cookies antes** (`{"click":"text=Decline all"}` / "Recusar"), senão o banner contamina a medição.
- `measure-colors.mjs` por área (hero, seção alternada, rodapé escuro). Hex medidos, nunca a olho.
- DOM: fontes computadas (`getComputedStyle`), tamanhos/pesos/tracking dos h1/h2, scripts carregados, vídeos.
- Cliente: measure-colors no logo (PNG) → cor de acento e grafite reais; geometria do logo vira o elemento-assinatura.
- Salvar `design-dna.json` (meta, design_system com measured_palette, design_style, visual_effects). Fonte comercial da referência → equivalente Google Fonts (ex.: Scto Grotesk → Hanken Grotesk).

## 4. Conceito e mapa de seções (aprovar antes de gerar mídia)
Exemplo KLAUS (estrutura moremedia):
1. Header mínimo (logo + telefone + "Menu ≡" → menu tela cheia).
2. Hero tipográfico gigante + 3ª linha em serifa itálica + selo circular girando com o elemento-assinatura.
3. Card de mídia largo = PEÇA DE MOVIMENTO (fita formando o K) + balões de serviço.
4. Trabalhos selecionados: grade assimétrica 7/5 + 8/4 (celular com reel, navegador com prints rolando, card escuro "O próximo case pode ser o seu" com marca d'água).
5. Agência (creme): manifesto + 2 colunas + números (só reais).
6. "Quatro frentes. Uma responsabilidade." — acordeão de colunas verticais (sanfona no celular).
7. Tecnologia & I.A. — 3 painéis escuros (chat de I.A., painel KPIs ilustrativo, agente de diagnóstico).
8. Segmentos em texto vazado (marquee de várias linhas).
9. Contato escuro ("Vamos *conversar?*") + selo + e-mail grande.
10. Índice de serviços em 3 colunas + copyright.
Sempre: pílula flutuante WhatsApp, cursor "Ver case" (só mouse), revelar ao rolar, `prefers-reduced-motion`.

## 5. Peça de movimento (Higgsfield) — ver `tecnicas.md`
- `balance` → estimativa → aprovação do usuário (1080p seedance_2_0 6s ≈ 54 créditos; gpt_image_2_5 high 2k é barato).
- Quadro FINAL primeiro (imagem do elemento-assinatura em 3D/material, fundo branco puro #FFFFFF), 2 variações.
- Vídeo de ENTRADA: start_image = branco puro, end_image = quadro final.
- Vídeo de SAÍDA (se houver): start_image = ÚLTIMO quadro extraído do vídeo de entrada (ffmpeg -sseof), end_image = branco. Prompt de física: "ONE single continuous ribbon… pulled… slides along its own length… no knots, no loops, no spirals, never breaks". Gere 2 modelos (seedance_2_0 + kling3_0) e escolha olhando quadro a quadro.
- Montar loop: entrada + segurar 0,4–1s + saída + 0,5s branco; `curves` para branco puro; 1600px desktop (~1 MB), 900–1100px mobile.

## 6. Construção
- 1 `index.html` + `assets/` (WebP, MP4 H.264 sem áudio + poster). Sem framework; GSAP/Lenis só se a referência exigir.
- Tokens no `:root` vindos do DNA; tipografia com `clamp()`; cantos 14px; pílulas 999px.
- Copiar os componentes do `tecnicas.md` (não reinventar).
- Textos: voz do cliente, curtos; 1 serifa itálica por título; nenhum número inventado (painéis ilustrativos MARCADOS como ilustrativos).

## 7. QA + entrega
`checklist-qa.md` completo, prints desktop e 390 na tarefa, link da prévia, créditos gastos. Produção só com approval.
