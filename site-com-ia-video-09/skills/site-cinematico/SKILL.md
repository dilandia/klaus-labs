---
name: site-cinematico
description: Cria sites e landing pages ULTRA PREMIUM com vídeo controlado pela rolagem (scroll-scrubbed video storytelling) e recria a experiência de sites de referência (ex. pear.no, vencedores Awwwards) com a identidade PRÓPRIA do cliente. Fluxo completo - briefing, design-dna da referência e do logo do cliente, roteiro de cenas, geração de imagens/vídeo no Higgsfield, preparo do vídeo para scrub (ffmpeg / sequência de frames), implementação (GSAP ScrollTrigger ou JS puro), validação desktop/mobile e entrega. Use quando pedirem "site premium", "landing cinematográfica", "vídeo na rolagem", "vídeo que roda com o scroll", "recriar site de referência", "copiar experiência de site", "apresentação de imóvel", "tour virtual na LP", "site tipo Awwwards", "scrollytelling".
---

# Site cinematográfico (vídeo na rolagem)

Página onde um vídeo de fundo avança/volta conforme a rolagem e textos entram em momentos certos, contando uma história (ex. câmera aérea da casa → aproxima → entra pela porta → tour pelos cômodos). Referência de técnica: pear.no. Método de origem: vídeo "GPT-6 Astra + Higgsfield" (ver `references/aprendizados-do-video.md`).

Referências desta skill:
- `references/prompt-base.md` — prompt original (imóvel) + versão parametrizada para outros nichos.
- `references/scroll-video.md` — código pronto (vídeo scrub + textos por progresso; variante canvas com frames WebP) e comandos ffmpeg.
- `references/higgsfield-prompts.md` — modelos, parâmetros e prompts cinematográficos.
- `references/aprendizados-do-video.md` — o método do vídeo com timestamps + como o pear.no é feito.

Ferramentas: Playwright (prints/validação), ffmpeg (cores e vídeo), conector MCP Higgsfield (`generate_image`, `generate_video`, `models_explore`, `balance`). Ao esperar um vídeo, consulte o status a cada ~30 s em vez de travar esperando.

## Regras inegociáveis
1. **Identidade é do cliente**, derivada do logo + espaço físico/Instagram dele. Da referência copiamos só a EXPERIÊNCIA (ritmo, scrub, pin, entrada de texto, respiro). Nunca paleta, logo, textos ou mídia da referência.
2. **Planejar antes de gerar mídia.** Nenhum crédito do Higgsfield é gasto sem roteiro de cenas aprovado.
3. **Custo = approval.** Antes de qualquer lote no Higgsfield: consultar `balance`, estimar créditos por item e pedir aprovação. Teste barato primeiro (480p/720p, `mode: fast` ou `seedance_2_0_mini`), final só depois.
4. **Sem emoji** — ícones Lucide SVG. **Sem inventar dado** do cliente (metragem, preço, prêmios): o que não veio no briefing fica `[a confirmar]`.
5. **Performance e mobile não são opcionais** (checklist fase 6). Vídeo de scrub pesado mata o site no celular.
6. **Deploy sempre com approval.** Publicar primeiro como prévia com `noindex`.

## Fluxo em fases

### Fase 0 — Briefing + referência
Coletar: nicho, objetivo da página (lead WhatsApp, form, agendamento), público, idiomas, URL(s) de referência, logo, Instagram/fotos reais do cliente (imóvel, estúdio, clínica), textos obrigatórios, CTA e prazo. Faltou algo essencial → perguntar antes (a IA do vídeo perguntou se o imóvel era real ou fictício; faça o mesmo: **fotos reais do cliente ou cenário demonstrativo?**).
Registrar no projeto `BRIEFING.md`.

### Fase 1 — design-dna (referência E cliente)
1. Referência: Playwright → prints 1440 e 390 em 3–4 pontos da rolagem (topo, 25%, 50%, 75%) + `html`/`eval` para detectar técnica (`<video>`, `<canvas>`, WebGL, GSAP, `currentTime`, sequências `f_001.webp`). Medir as cores e o estilo nos prints → `dna-referencia.json`. Aproveitar principalmente `design_style` (composição, respiro, ritmo) e `visual_effects.scroll_effects` (scrub, pin, trigger points).
2. Cliente: medir o **logo** e fotos do espaço (measure-colors com hex medidos, nunca a olho) → `dna-cliente.json`. Geometria e caráter tipográfico do wordmark viram 2–3 motivos gráficos.
3. Fundir: `dna-final.json` = `design_system` + cores do CLIENTE, `visual_effects` + ritmo da REFERÊNCIA. Conferir que não repete visual de outro site já feito (`registro/construcoes.md` da site-premium).

### Fase 2 — Roteiro de cenas (shot list) ANTES de gerar mídia
Tabela obrigatória, aprovada antes de gerar:

| # | Trecho da rolagem | Câmera / o que se vê | Texto na tela (lado/posição) | Duração no vídeo |
|---|---|---|---|---|
| 1 | 0–15% | Aérea diagonal alta, casa no terço direito, terreno visível | H1 + subtítulo à esquerda (área limpa) | 0–2,5s |
| 2 | 15–35% | Câmera desce e aproxima da fachada | "Arquitetura..." | 2,5–5s |
| 3 | 35–50% | Atravessa a porta principal | ... | 5–7s |
| … | … | Tour: sala → cozinha → suíte → jardim | 1 texto curto por cômodo | … |

Regras do roteiro:
- **Um plano-sequência contínuo, câmera sempre andando para frente**, velocidade constante, sem cortes (corte no scrub parece bug). Se precisar de vários clipes, o último frame de um é o primeiro do seguinte.
- **Área de texto reservada na composição** (ex. terço esquerdo/inferior mais limpo e escuro) — escrever isso no prompt de imagem e vídeo.
- 4–7 textos no total, curtos (kicker + título + 1 linha). Cada um com início/fim em % da rolagem.
- Altura de rolagem: ~100–150vh por cena (total 500–900vh). Duração total de vídeo 8–20s.
- Resto da página depois do vídeo (galeria, planta, diferenciais, FAQ, CTA, rodapé) em layout normal.

### Fase 3 — Geração no Higgsfield
Detalhes e prompts em `references/higgsfield-prompts.md`. Resumo:
1. `balance` + estimativa → approval.
2. **Keyframes primeiro (imagens)**: frame inicial (aérea) e frames-chave (fachada/porta, interior principal, final). Mesmo prompt-base de estilo em todos (luz, hora do dia, materiais, lente) para consistência; usar a imagem anterior como referência da próxima. Os keyframes são aprovados antes do vídeo.
3. **Vídeo**: image-to-video com `start_image` + `end_image` (Seedance 2.0 / 2.5, FLUX 3 Video, MiniMax H3), `generate_audio: false`, 16:9 desktop. Clipes de 5–10s encadeados por keyframes ou um único de até 15–30s (Seedance 2.5).
4. **Mobile**: gerar/reenquadrar 9:16 (`reframe` ou geração própria com os mesmos keyframes reenquadrados) — cortar 16:9 no centro costuma jogar a casa para fora.
5. Baixar os arquivos finais para `midia/raw/` e anotar job IDs + prompts em `midia/PROMPTS.md`.

### Fase 4 — Preparar o vídeo para scrub
Comandos exatos em `references/scroll-video.md`. Escolha:
- **A) Vídeo all-intra** (padrão, simples): H.264 `-g 1` (ou keyint 2–5 se ficar grande) + WebM VP9, sem áudio, `+faststart`, 1920 desktop / 720–1080 vertical mobile. Meta: ≤ 8–12 MB desktop, ≤ 4–6 MB mobile.
- **B) Sequência de frames WebP em canvas** (o que o pear.no faz: ~121 frames por cena, 1440px desktop / 768px mobile): mais suave em iOS/Safari e sem travada de seek; mais requisições. Usar quando A travar no mobile ou quando a qualidade exigir.
Sempre gerar **poster** (1º frame WebP) e checar peso de cada arquivo.

### Fase 5 — Implementação
Atalho para o resto da página (e para vídeo de rolagem simples): o motor **KM Motion** da skill `site-premium` (`motor/`, manual em `references/motor-km.md`) já faz cena presa, `<video data-km="scrub">`, textos por trecho (`data-km-range`) e movimento reduzido. Use o código desta fase quando precisar da variante B (frames em canvas) ou de controle fino.
Antes de escrever a cena: entrevista, roteiro de cenas e registro anti-repetição da `site-premium` (`references/entrevista-e-cenas.md`, `registro/construcoes.md`).
Base em `references/scroll-video.md` (HTML+CSS+JS testado):
- Seção `.cine` alta (ex. 700vh) com filho `position: sticky; top:0; height:100svh` segurando vídeo/canvas + camadas de texto (pin sem biblioteca). Alternativa: GSAP ScrollTrigger `pin + scrub` com versão FIXADA (`gsap@3.12.5`) via cdnjs/jsdelivr.
- Progresso 0→1 da seção → `video.currentTime = p * duration` com suavização (lerp no `requestAnimationFrame`), nunca seek direto a cada evento de scroll.
- Textos com `data-in`/`data-out` em progresso; fade + translate; barra de progresso lateral clicável (no vídeo foi elogiada: usuário sabe onde está) e no topo no mobile.
- Contraste: gradiente escuro atrás da área de texto; texto nunca sobre ponto claro do vídeo.
- `prefers-reduced-motion`: sem scrub, mostra poster + textos empilhados. `preload` só do vídeo do dispositivo certo (`matchMedia`). Resto da página: imagens WebP lazy, dims, fontes auto-hospedadas.
- Design tokens do `dna-final.json` em `:root`; ícones Lucide; CTA → WhatsApp/form do cliente.

### Fase 6 — Validação
0. Rode `node <site-premium>/scripts/verificar-rolagem.mjs <url>` (prints da rolagem em 1440/390/360 + movimento reduzido, trecho morto, rolagem lateral, console) e LEIA os prints. Dentro da cena de vídeo, trecho "morto" significa que o frame não mudou: vídeo não carregou ou GOP longo.
1. Playwright: 1440×900, 390×844 e 360×800; prints em 0%, 20%, 40%, 60%, 80% e fim da seção cine (usar `eval` `window.scrollTo`) → confirmar que o frame muda e o texto certo aparece; 0 overflow horizontal (`document.documentElement.scrollWidth <= innerWidth`), 0 erro de console, 0 imagem quebrada.
2. Checklist: WebP 30–80 KB por foto, `width/height`, `loading="lazy"` (menos 1ª dobra com `fetchpriority="high"`), favicon 64 + apple-touch 180, toque ≥ 44px, peso inicial medido (meta: 1ª dobra < 1,5 MB; vídeo carrega após poster), Lighthouse mobile (meta ≥ 90 perf com vídeo; ≥ 95 demais categorias), og 1200×630 própria.
3. Teste de fluidez: rolar rápido e devagar, voltar para cima — sem tela preta, sem salto. Se travar no mobile → trocar para variante B ou reduzir keyint/resolução.

### Fase 7 — Entrega
- Prévia com `noindex`, após aprovação de publicação. Validar em produção (200, content-type `video/mp4`/`video/webm`/`image/webp`, `Accept-Ranges: bytes` no servidor para seek) e só então mandar o link.
- Aprovado → publicar no domínio final (build estático, SEO, sitemap, robots).
- Registrar: link, prints, pesos, créditos gastos, job IDs da geração.

## Erros comuns
- Vídeo com GOP longo (padrão das IAs/encoders) → seek lento, scrub "engasga". Sempre reencodar (fase 4).
- Vídeo com cortes ou câmera parada → scrub sem sensação de movimento.
- Texto sobre área clara/detalhada do vídeo → ilegível; reservar área no prompt.
- Gerar o vídeo antes do roteiro → retrabalho e crédito jogado fora.
- Mesmo arquivo 16:9 no celular → casa some ou fica minúscula; usar versão vertical.
- `autoplay` + scrub juntos → brigam; no scrub o vídeo fica `muted playsinline` e pausado, só `currentTime` muda.
- Trocar mídia mantendo o mesmo nome → cache mostra a antiga; usar nome novo.
