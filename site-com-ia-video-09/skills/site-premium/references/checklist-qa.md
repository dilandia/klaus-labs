# Checklist de QA — site premium (marcar tudo antes de pedir approval)

## Conteúdo
- [ ] Nenhum número, prêmio, depoimento ou resultado inventado (só o que o cliente confirmou). Painéis demonstrativos marcados "ilustrativo".
- [ ] Nenhum nome de pessoa da agência no material; assinatura "Equipe <sua agência>".
- [ ] Mídia real do cliente; reels como VÍDEO (nunca print); foto de banco/I.A. só marcada.
- [ ] 1 serifa itálica por título; acento de cor do cliente só como pontuação.
- [ ] CTA de WhatsApp com mensagem pré-preenchida certa; e-mail/telefone corretos.
- [ ] `noindex` na prévia; textos sem erro de português (acentos!).
- [ ] Negócio com Google Meu Negócio (SKILL.md seção 1b): botão "Avaliar no Google" + link do perfil + "Como chegar" pelo place_id, no bloco de endereço E no rodapé, em todos os idiomas; os 3 links abrem o perfil certo.
- [ ] Endereço/telefone do texto e do JSON-LD iguais ao perfil do Google (NAP); `hasMap` e `sameAs` com o perfil.

## Visual (prints na tarefa)
- [ ] Desktop 1440: hero, peça de movimento (3 momentos: entrando, formada, saindo), cases, seções escuras, rodapé.
- [ ] Celular 390 (iframe fixo ou mobile do navegador): `scrollWidth == clientWidth` (sem rolagem lateral), hero, peça, cases, sanfona, menu aberto.
- [ ] Objeto da peça cabe no card (não estoura em cima/embaixo) e entra/sai pelas bordas da página.
- [ ] Balões não se sobrepõem (contar interseções via JS = 0) e não cobrem o miolo da peça.
- [ ] Títulos sem letra cortada (g, q, p, ç).

## Técnico
- [ ] Console sem erro (`read_console_messages` onlyErrors).
- [ ] Sintaxe dos scripts: extrair `<script>` e `node --check`.
- [ ] Peça: vídeo desktop ≤ 1,2 MB, mobile ≤ 0,5 MB; canto do vídeo = 255,255,255.
- [ ] Imagens WebP com width/height; vídeos de case com `preload="none"` + `data-src` + poster.
- [ ] `prefers-reduced-motion` desliga animações; `-webkit-text-size-adjust:100%`.
- [ ] Vídeo retoma ao voltar à aba (visibilitychange) e só anima com a seção visível.
- [ ] Créditos Higgsfield gastos anotados na tarefa (job IDs + prompts em `midia/PROMPTS.md`).

## Entrega
- [ ] Link da prévia + prints + o que ficou para o cliente decidir.
- [ ] GUIA.md do cliente atualizado (onde está cada coisa, decisões).
- [ ] Produção só com aprovação do usuário (backup da versão anterior, raiz antiga preservada em subpasta se for troca de home).
