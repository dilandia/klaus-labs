# Apify — Instagram público sem login

O Instagram mostra "faça login" para navegador automático. A Apify roda scrapers públicos (sem usar a sua conta nem cookie) e devolve os dados em JSON.

## Criar a chave (5 minutos)
1. Crie uma conta grátis em https://apify.com?fpr=klauslabs (dá para entrar com Google).
2. Menu **Settings → API & Integrations → Personal API tokens** → copie o token.
3. Na pasta do projeto, crie um arquivo `.env` com:
   ```
   APIFY_TOKEN=cole_o_token_aqui
   ```
4. Coloque `.env` no `.gitignore`. **Nunca** mostre o token na tela nem mande para ninguém.

## Custo
- O plano grátis dá um crédito mensal (confira o valor atual em https://apify.com/pricing). Quando acaba, a conta para até o mês seguinte; não cobra nada sozinha.
- Um cliente típico (1 perfil + 30 posts) custa poucos centavos de dólar. Dá para dezenas de clientes por mês no plano grátis.
- Actors usados: `apify/instagram-profile-scraper` (perfil + últimos posts) e `apify/instagram-post-scraper` (mais posts).

## Erros comuns
| Mensagem | O que fazer |
|---|---|
| `APIFY_TOKEN ausente` | Criar o `.env` (passo 3) na pasta onde o Claude Code está aberto |
| `HTTP 401` | Token errado ou apagado: gerar outro |
| `HTTP 402` / limite | Crédito do mês acabou: esperar o mês virar ou ativar pagamento |
| `perfil não encontrado ou privado` | Conferir o @; perfil privado não dá para coletar |
| Fotos com erro ao baixar | Os links do Instagram expiram: rode de novo (o script baixa na hora) |
