# Prompt-base

## 1. Prompt original do Diego (imóvel) — literal

```
Quero fazer uma landing page para apresentar um imóvel. Essa apresentação desse imóvel vai acontecer com um vídeo de plano de fundo e esse vídeo vai sendo reproduzido conforme rolamos a página.
No vídeo, inicialmente, vai ser uma casa que vai estar sendo apresentada com uma câmera meio de cima dela, assim. Ela vai estar meio na diagonal e vai mostrar o terreno e tudo mais. E aí a parte da esquerda vai ser um pouco mais limpa e nós teremos um texto. Será o texto didático ali da landing page, o título, explicando mais ou menos.
E conforme a gente vai rolando a página, a câmera vai se aproximando da casa. Ela entra pela porta principal e ela faz um tour. Essa câmera vai fazendo um tour pelos cômodos da casa e conforme ela vai fazendo esse tour, em certos momentos textos vão aparecendo para ir explicando o que cada coisa está acontecendo.
Então essa landing page vai ter esse vídeo que vai sendo reproduzido conforme rolamos a página, vai ser um vídeo bem suave e os textos vão aparecendo. Então vai contar uma história, vai ser uma experiência semelhante a esse site aqui que eu estou te mandando:
https://pear.no/
Use essa skill para analisar esse site referência:
https://github.com/zanwei/design-dna
Analise ele, entenda o que eu estou falando para que a gente possa trazer essa mesma experiência, essa fluidez do vídeo, essa história que é contada.
Os vídeos, as mídias do projeto, eu quero que você utilize a Higgsfield. Faça com que esse vídeo fique bem cinematográfico, chamativo, realista, minimalista, moderno e fluido.
Eu já adicionei esse plugin aqui. Antes de começar a criar, planeje como tudo vai ser para termos o melhor resultado possível.
```

Por que funciona: descreve a **câmera** (posição inicial, diagonal, aproximação, entrada pela porta, tour), reserva a **área do texto** (esquerda limpa), dá **referência de experiência** (pear.no) + **ferramenta de análise** (design-dna) + **ferramenta de mídia** (Higgsfield), define **adjetivos de estilo** e exige **planejar antes**.

## 2. Versão parametrizada (outros nichos)

Preencher as chaves e colar como tarefa para o seu agente:

```
Quero uma landing page de {TIPO_NEGOCIO} para {CLIENTE} ({CIDADE}), objetivo: {OBJETIVO_CTA}.
A apresentação acontece com um vídeo de fundo que avança e volta conforme a pessoa rola a página, contando uma história em um único plano-sequência suave.

Cenas (na ordem da rolagem):
{CENAS}

Em cada cena, a área {LADO_TEXTO} do quadro fica mais limpa e escura para o texto. Os textos entram em momentos específicos da rolagem explicando o que está sendo mostrado (máx. 1 título curto + 1 linha por momento).
Depois do vídeo, a página continua normal: {SECOES_EXTRAS}.

Experiência de referência (copiar só o ritmo, o scrub, o pin e a entrada dos textos — NUNCA cores, logo ou mídia): {REFERENCIA_URL}
Analise a referência com a skill design-dna (fase 2) e analise também o logo e o Instagram do cliente ({LOGO_OU_INSTAGRAM}) — a identidade visual é a DO CLIENTE.

Mídias: gerar no Higgsfield. Tom: {TOM}. Estilo do vídeo: cinematográfico, realista, minimalista, moderno, fluido, câmera sempre em movimento, sem pessoas olhando para a câmera, sem texto na imagem.
Siga a skill site-cinematico: antes de gerar qualquer mídia, me entregue o roteiro de cenas (trecho de rolagem × câmera × texto) e a estimativa de créditos para aprovação.
```

### Exemplos de `{CENAS}` por nicho

**Imobiliária (casa/condomínio)**
1. Aérea diagonal alta ao entardecer, casa e terreno, lado esquerdo com céu/gramado limpo.
2. Drone desce e se aproxima da fachada em arco suave.
3. Câmera atravessa a porta principal aberta.
4. Tour: living com pé-direito duplo → cozinha gourmet → suíte master com vista → área de lazer/piscina.
5. Recua para fora pela piscina e sobe até a aérea do pôr do sol (frame final = fechamento com CTA).

**Estúdio de tatuagem**
1. Plano fechado macro na fachada/letreiro à noite, neon ou metal refletindo (cores do logo).
2. Câmera entra pela porta, percorre o balcão e a parede de flashes.
3. Dolly lento sobre a bancada: agulhas, tintas alinhadas, luvas (sem sangue, sem pele real se não houver foto autorizada).
4. Close na mão do tatuador finalizando uma peça (usar foto real de trabalho como keyframe).
5. Abre para o salão inteiro e para na cadeira vazia iluminada (CTA "sua sessão").

**Clínica (estética/odonto/saúde)**
1. Fachada/recepção clara, luz natural da manhã, lado esquerdo com parede branca limpa.
2. Câmera desliza pela recepção até o corredor.
3. Entra na sala de atendimento: equipamentos em destaque, superfícies limpas.
4. Close em detalhes de cuidado (materiais, tecnologia) — sem antes/depois, sem promessa de resultado.
5. Termina na janela/ambiente de descanso (CTA agendar).
Atenção compliance: nada de alegação de resultado nem rosto de paciente sem autorização.

**Restaurante**
1. Aérea/fachada ao anoitecer com luzes acesas.
2. Câmera entra pela porta e passa pelo salão com mesas postas.
3. Atravessa a cozinha aberta: fogo, finalização do prato assinatura.
4. Travelling sobre a mesa servida (pratos reais do cardápio como keyframes).
5. Termina na taça/mesa com vista (CTA reservar/rota).

### Valores de `{TOM}` sugeridos
- Imobiliária alto padrão: "sofisticado, silencioso, luz dourada de fim de tarde".
- Tatuagem: "autoral, noturno, contraste alto, textura".
- Clínica: "limpo, acolhedor, luz natural, confiança".
- Restaurante: "quente, sensorial, luz de vela e fogo".
