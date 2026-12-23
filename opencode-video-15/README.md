# OpenCode grátis: 11 I.A.s e o roteador

**Acabou o limite da sua I.A. no meio do projeto?** No OpenCode você troca de modelo e continua na mesma conversa. Aqui está o material completo da aula: as 11 opções grátis, o roteador que faz a troca sozinho e o comando usado no vídeo.

Feito por **Diego Ramos**, especialista em inteligência artificial e desenvolvedor de agentes, dono do canal [@diegorgo no YouTube](https://www.youtube.com/channel/UCHXHRdd6Sp3Cd7poovCBbew) e fundador da Klaus Agência.

Aula completa: https://youtu.be/4um4F305I1c

## O que você monta

1. Instala o OpenCode e usa o DeepSeek grátis que já vem nele.
2. Conecta o Google AI Studio, o OpenRouter e outras opções grátis.
3. Monta o roteador, que passa para a próxima I.A. quando o limite de uma acaba.
4. Testa se a conversa continua depois da troca.
5. Faz o desafio: uma página de verdade, começada em uma I.A. e terminada em outra.

## Os arquivos

| Arquivo | Para que serve |
|---|---|
| [cola-rapida-opencode.html](cola-rapida-opencode.html) | **O guia completo.** Baixe e abra no navegador. Funciona sem internet e salva o seu progresso. |
| [01-COMANDO-GERAR-A-COLA.txt](01-COMANDO-GERAR-A-COLA.txt) | **O comando do vídeo**, para o seu OpenCode criar a própria página. |
| [02-COMANDO-DO-DESAFIO.txt](02-COMANDO-DO-DESAFIO.txt) | **O desafio da aula**: uma página de negócio feita com duas I.A.s no mesmo chat. |

Prefere abrir direto? https://klauslabs.com.br/guia/opencode/

## Ligar o roteador no OpenCode

Com o [FreeLLMAPI](https://github.com/tashfeenahmed/freellmapi) aberto no seu PC e as chaves cadastradas, rode no PowerShell:

```powershell
npx freellmapi setup-opencode --url http://127.0.0.1:31415 --api-key SUA_CHAVE_UNIFICADA
```

Depois abra o OpenCode, rode `/models` e escolha **Auto**, do FreeLLMAPI.

## Avisos

- Modelos e limites mudam toda semana. Os dados foram conferidos em 23/12/2026.
- Várias empresas usam as conversas do plano grátis para treinar. Não envie senha, CPF nem dado de cliente.
- O FreeLLMAPI é para estudo e uso pessoal, não para produção.

Comunidade gratuita: https://klauslabs.com.br/grupo
