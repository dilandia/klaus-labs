# Higgsfield — modelos, parâmetros e prompts cinematográficos

No vídeo de origem o agente usou o MCP do Higgsfield com **Nano Banana** (imagens/keyframes) e **Seedance** (vídeo). Catálogo conferido via `models_explore` em 30/09/2026 — confira de novo antes de gerar (`models_explore action:"get" model_id:"..."`), os modelos mudam.

## Ferramentas MCP na ordem
1. `balance` → créditos disponíveis. Estimar o lote e **pedir approval** (nunca gerar lote sem aprovação).
2. `get_workflow_instructions` (sem argumento) — obrigatório antes de vídeo multi-etapas, segundo o próprio MCP.
3. `models_explore action:"recommend"` se estiver em dúvida sobre o modelo.
4. Imagens: `generate_image` (ou `generate_image_batch` para os keyframes) → `jobs_wait` → `show_generation_by_ids`.
5. Vídeo: `generate_video` com `medias` (`start_image`, `end_image`, `image_references`) → `jobs_wait`.
6. Ajustes: `reframe` (16:9 → 9:16 para mobile), `upscale_video`/`upscale_image` só no final aprovado.
7. Fotos reais do cliente: `media_upload` / `media_import_url` para virar `image_references`/`start_image`.

## Modelos recomendados

| Uso | Modelo (id) | Parâmetros úteis |
|---|---|---|
| Keyframes com consistência entre si | Nano Banana Pro / 2 | passar a imagem anterior como referência |
| Keyframe "design/arquitetura" com texto zero | GPT Image 2 | bom em composição e área vazia |
| Vídeo principal, keyframe inicial+final | `seedance_2_0` | 4–15s, `mode` std/fast, 480p–4k, `generate_audio:false`, `genre:"auto"`, 16:9 ou 9:16 |
| Plano-sequência longo num só take | `seedance_2_5` | 4–30s, `mode:"omni_reference"` com keyframes, `draft:true` (480p barato) → finalizar com `draft_job_id` em 1080p |
| Teste barato de movimento | `seedance_2_0_mini` | 480/720p, mesmos papéis de mídia |
| Alternativa multi-keyframe | `flux_3_video` | 5–20s, start/end + referências, 720/1080p, `generate_audio:false` |
| Alternativa rápida c/ keyframes | `minimax_h3_max` | 5–15s, start/end, até 768p |
| Só frame inicial | `kling3_0_turbo` | 3–15s, barato/rápido |

Sempre `generate_audio: false` (scrub é mudo e áudio custa). Resolução final 1080p (desktop) — 4k não compensa, vai ser reencodado para 1920 e comprimido.

## Estratégia de custo (ordem que economiza)
1. Keyframes em 1 lote (5–6 imagens) → approval visual.
2. **Rascunho** do vídeo: `seedance_2_5` com `draft:true` ou `seedance_2_0` `mode:"fast"` 720p → confere o movimento.
3. Final só dos trechos aprovados em 1080p.
4. Mobile: `reframe` do final para 9:16 (1 chamada) em vez de gerar tudo de novo; se o assunto sair do quadro, gerar vertical com os mesmos keyframes reenquadrados.
Registrar créditos gastos na issue.

## "Bíblia de estilo" (colar no fim de TODO prompt de imagem e vídeo do projeto)
```
Photorealistic architectural cinematography, shot on ARRI Alexa 35 with 24mm and 35mm prime lenses,
golden hour soft side light, natural color grade, subtle film grain, clean minimalist modern architecture,
warm oak wood, raw concrete, large glass panels, neutral stone, uncluttered styled interiors,
no people, no text, no logos, no watermark, consistent materials and furniture across all shots.
```
Adaptar materiais/luz ao cliente (usar cores reais do `dna-cliente.json`: ex. acento dourado → luminárias e metais em latão).

## Keyframes (imagens, 16:9, 1920×1080 ou maior)

**K1 — abertura aérea diagonal (área de texto à esquerda)**
```
High aerial drone view at a 45-degree diagonal of a single-story modern minimalist house on a large landscaped lot,
the house placed in the RIGHT THIRD of the frame, the LEFT 40% of the frame calm and uncluttered
(soft lawn and open sky, darker tones) as a safe area for website headline text,
long driveway, native trees, infinity pool visible, late afternoon. [BÍBLIA]
```

**K2 — fachada / porta principal**
```
Eye-level wide shot walking toward the main entrance of the same house, tall pivot front door slightly open,
warm interior light glowing through, symmetrical composition, left side of frame in soft shadow. [BÍBLIA]
Reference: K1 (same architecture, same materials, same time of day).
```

**K3 — living** · **K4 — cozinha** · **K5 — suíte** · **K6 — área externa/piscina (final)**
```
Interior wide shot of the double-height living room of the same house seen from the entrance,
camera at chest height, floor-to-ceiling windows to the garden, low sofa, sculptural lamp,
left third darker and simple for text overlay. [BÍBLIA] Reference: K1, K2.
```
(Repetir o padrão trocando o cômodo; sempre citar "same house" + referências anteriores.)

Se o imóvel é REAL: usar as fotos do cliente como `image_references` e pedir "recreate faithfully this exact room" — não inventar cômodo que não existe. Réplica fiel não leva aviso de "imagem ilustrativa" (regra do Diego, 04/10/2026: afasta o lead).

## Vídeo — trechos encadeados (start_image → end_image)

**V1 (K1 → K2) — aproximação aérea**
```
One continuous smooth drone shot: starting high and diagonal over the house, the camera slowly descends
and glides forward in a gentle arc toward the main entrance, ending at eye level in front of the open front door.
Constant slow speed, no cuts, no shake, no zoom jumps, stabilized gimbal movement. [BÍBLIA]
```
**V2 (K2 → K3) — entrada pela porta**
```
Continuous steadicam shot moving forward through the open front door into the house, revealing the double-height
living room, smooth constant forward dolly, no cuts, exposure adapts naturally from exterior to interior. [BÍBLIA]
```
**V3 (K3 → K4 → K5)** — "continuous steadicam tour gliding from the living room to the kitchen island, then down the hallway into the master suite…"
**V4 (K5 → K6)** — "…exits through the sliding glass doors to the pool deck and slowly rises into a gentle aerial pull-back at sunset."

Parâmetros: 6–10s por trecho, 16:9, 1080p, `generate_audio:false`. O `end_image` de um trecho = `start_image` do próximo (a emenda some no ffmpeg — ver `scroll-video.md`).

**Take único (Seedance 2.5, até 30s)**: `mode:"omni_reference"`, K1…K6 em `image_references`, prompt com a sequência inteira ("starts…, then…, then…, ends…") — menos emendas, mais risco de o meio sair diferente. Testar em `draft:true` primeiro.

## Regras de prompt para scrub
- Câmera **sempre avançando** em velocidade constante; nada de parar e girar no lugar (no scrub parece travado).
- **Sem cortes, sem transições, sem flashes**, sem pessoas andando rápido (ficam estranhas ao voltar a rolagem).
- Luz estável; mudanças de exposição suaves.
- Reservar área de texto (terço esquerdo/inferior) em todos os prompts.
- Evitar reflexos e telas com texto (a IA gera letras falsas).
- Mesma hora do dia, mesmos materiais e mobília em todos os trechos → consistência (foi o ponto mais elogiado no vídeo de origem).

## Checklist antes de aprovar a mídia
- [ ] Emendas entre trechos sem salto de luz/posição.
- [ ] Nenhum objeto "derretendo" ou mudando de lugar (conferir quadro a quadro nas emendas).
- [ ] Área de texto limpa em todos os momentos em que há texto (cruzar com a shot list).
- [ ] Versão 9:16 com o assunto enquadrado.
- [ ] Prompts + job IDs + créditos anotados em `midia/PROMPTS.md`.
