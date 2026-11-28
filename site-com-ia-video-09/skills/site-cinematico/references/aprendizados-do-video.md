# Aprendizados do vídeo + anatomia do pear.no

Fonte: "Essa Combinação é INSANA! (GPT-6 Astra + Higgsfield)" — Gustavo Campelo, 8min44 — https://www.youtube.com/watch?v=PKr5LhEAR14 (analisado pela transcrição automática em PT; o prompt mostrado na tela é o mesmo que está em `prompt-base.md`).

## O método, com timestamps
| Tempo | O que acontece | Lição para nós |
|---|---|---|
| 00:00–01:30 | Referência: pear.no (Awwwards). Hero com vídeos que mudam a cada recarga; ao rolar, o vídeo **para de tocar em loop e passa a responder à rolagem**; conteúdo entra à esquerda. | A experiência é: loop no topo → scrub na história → textos laterais. |
| 02:00–02:45 | Escolha do nicho: "que vídeo faz sentido descer a página e ajudar na conversão?" → imobiliária/condomínio: revelar casa, pátio, entrar e mostrar o interior. | O vídeo precisa DEMONSTRAR o produto (imóvel, espaço, processo). Sem motivo de negócio, uma LP simples converte melhor (07:36). |
| 02:45–04:00 | Stack: LLM como "cérebro" (Codex/GPT; "poderia ser Claude") + Higgsfield para mídia via **MCP/plugin**. | Nosso equivalente: o seu agente (Claude Code) + conector MCP Higgsfield. |
| 04:00–04:35 | Prompt simples em linguagem natural: descreve câmera, área de texto, referência e estilo. | Descrever a CÂMERA e a ÁREA DO TEXTO é o que faz o resultado sair certo. |
| 04:35–05:05 | Passa o link da skill **design-dna** ("converte UI de referência em JSON de design DNA") + URL da referência para a IA entender e reproduzir "no nosso nicho e no nosso estilo". | design-dna na referência = experiência; identidade vem do cliente. |
| 05:05–05:20 | A IA **perguntou antes**: o imóvel é real? tem fotos? ou criar imóvel fictício de demonstração? | Fase 0 obrigatória: fotos reais × demonstrativo. |
| 05:20–05:55 | A IA operou o Higgsfield via MCP: **Seedance** para vídeo, **Nano Banana** para imagens. ~6 min de planejamento + perguntas, depois ~24 min de execução. | Planejar primeiro; geração + implementação ≈ meia hora de agente. |
| 06:00–06:35 | Resultado: vídeo avança com a rolagem; a IA deixou **espaço livre no canto inferior esquerdo** para o texto ter contraste ("se estivesse à direita não teria contraste tão bom"). Indicador "Explorar" sobe ao rolar. | Reservar área de texto já no prompt da mídia. |
| 06:35–07:05 | Entra na casa; **consistência** mantida (móveis, jardim); vídeo "tranquilo", **câmera única** como no pear. | Plano-sequência contínuo, mesmo estilo em todos os trechos. |
| 07:05–07:35 | **Barra de progresso à esquerda** (usuário sabe onde está), clicável com rolagem suave; rodapé do bloco muda junto. Resto do site limpo com imagens dos quartos. Crítica: rodapé poderia ter algo à direita. | Capítulos clicáveis + indicador são parte da experiência. Resto da página em layout normal. |
| 07:36–08:05 | "Veja se faz sentido para seu nicho; às vezes vale mais algo simples e minimalista." | Oferecer cine só quando o produto se beneficia (imóvel, espaço, experiência). |
| 08:05–08:35 | **Mobile**: progresso vai para o topo, conteúdo embaixo com contraste, vídeo visível. | Layout mobile próprio: barra no topo, texto na base com gradiente. |

Não verificado (não foi possível extrair frames do vídeo): parâmetros exatos usados no Higgsfield (duração, resolução, keyframes). A skill usa os parâmetros confirmados no catálogo do MCP (`higgsfield-prompts.md`).

## Anatomia técnica do pear.no (inspecionado em 30/09/2026)
- Página em React/Vite; tudo acontece em uma seção `.stage` com vários `<canvas>` (`.gl` WebGL, `.fly`, `.trans`, `.lines`, `.ftx`).
- **Hero**: `<video class="src" autoplay muted loop playsinline>` (`/films/signal.mp4`, há também `colossus.mp4` e `reveal.mp4` com posters `.jpg`) — sorteio de vídeo por recarga. O vídeo é enviado como **textura WebGL** (`texImage2D`/`texSubImage2D`) e desenhado no canvas com shader.
- **Trechos de scroll**: NÃO são vídeo — são **sequências de frames WebP** (`/films/flysky`, `/films/trans`, `/films/plan`, `/films/tree`, `/films/coda`, `/films/model/<nome>/<largura>/f_001.webp`), em geral **121 frames** por trecho (um de 89, um de 362), em duas larguras: **1440 (desktop) e 768 (mobile, `max-width: 820px`)**.
- Carregamento **progressivo por prioridade** (ordem salteada, `img.decode()` antes de usar) e cada sequência mapeada a uma faixa de progresso da rolagem (início/fim em fração 0–1).
- Transições entre trechos por canvas próprio (`.trans`), textos entrando à esquerda, rodapé com vídeo em loop (`footer-loop.mp4`, `preload="none"`).
- Assinatura/logotipo desenhado por `stroke-dashoffset` (SVG path draw) conforme progresso.

Tradução prática: para nosso volume de trabalho, a variante A (vídeo com GOP curto) resolve 80% dos casos; a variante B (frames WebP 1440/768, ~120 por cena, carregamento progressivo) é o "modo pear" quando o scrub precisar ser perfeito no celular. WebGL/shaders só se o projeto justificar.
