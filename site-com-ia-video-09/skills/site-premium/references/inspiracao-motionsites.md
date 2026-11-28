# Inspiração: motionsites.ai (e outras vitrines)

**O que é:** biblioteca de ~500 prompts de sites animados para colar em Lovable, Bolt, Cursor, Claude ou v0
(criador solo, Viktor Odainyi). Pago (US$ 129/trimestre, 279/ano, 399 vitalício); conta grátis libera 3
prompts; tem MCP para Claude Code. **Não compramos:** usamos a vitrine (grátis) como repertório de IDEIAS.
O prompt genérico gera o "site com cara de template" que o nosso método existe para evitar.

## Como usar na skill
1. Na fase de referências (depois da entrevista), abra https://motionsites.ai/ e filtre pela categoria
   próxima do cliente (Portfolio, SaaS, Travel, Fintech, Interactive, 3D…).
2. Escolha 1–2 cards cuja **mecânica** sirva à história do cliente (não a estética). Anote no BRIEFING:
   "mecânica X do card Y → vai virar Z neste site".
3. Recrie a mecânica com o motor KM e a identidade do cliente. Nunca copie texto, imagem ou paleta.

## Padrões que se repetem nos melhores cards (repertório)
| Padrão | Exemplo de nome no site | Como fazemos |
|---|---|---|
| Objeto 3D/escultural como herói | Particle Brain, Facet Glass, Orbit Sphere | vídeo Higgsfield com fundo branco em `multiply`, ou porte Canvas leve (`componentes-movimento.md`) |
| Herói que conta história rolando | Jellyfish Scroll, Freight Scroll Hero | cena presa com vídeo `scrub` (site-cinematico) |
| Revelação ao passar o mouse | Ink Reveal, Good Fox Hover | `data-km="mask"` + `clip-path` no hover (desktop; no celular, mostrar aberto) |
| Fita/carrossel de mídia | Video Ribbon, Outfit Carousel | `data-km="track"` em cena presa |
| Fundo de vídeo atmosférico | (produto "Backgrounds") | vídeo curto WebM/MP4 com poster, `preload="none"`, escurecido atrás do texto |
| Vidro fosco | Facet Glass, Glass Tree | painel `backdrop-filter: blur()` com borda 1px clara |
| Partículas/generativo | Particle Brain, Solar Fog | canvas leve com fallback estático; nunca na 1ª dobra do celular |
| Rodapé e FAQ como peça de design | Shipcraft Footer, Halftone FAQ | rodapé com chamada única + palavra gigante vazada |
| Tipografia editorial no herói | Velia, Peculiar Atelier | display com tracking negativo + 1 palavra em serifa itálica |
| Loja/produto interativo | Loops Virtual Store | só se o cliente vende produto físico com foto boa |

Outras vitrines para TÉCNICA (não estilo): awwwards.com (Sites of the Day), godly.website, siteinspire.com.
