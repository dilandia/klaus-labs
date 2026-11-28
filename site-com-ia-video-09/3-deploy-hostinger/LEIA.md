# Publicar a prévia na Hostinger

O site fica pronto em `clientes/<cliente>/03-site/`. Aqui ele vai para a internet como **prévia**: uma subpasta do seu domínio (ex.: `seusite.com.br/previa/nome-do-cliente/`), fora do Google, para você mandar o link ao cliente antes de ele fechar.

## 1. A VPS (se ainda não tem)

1. Entre na Hostinger pelo link com 20% de desconto na primeira compra: https://www.hostinger.com/br?REFERRALCODE=OX4DIEGOR8B5
   Já tem conta lá? O desconto é de primeira compra: crie a conta com outro e-mail.
2. **Hospedagem → Servidor VPS → KVM 2** (o plano indicado na aula, para não precisar trocar de servidor depois). O de 12 meses compensa.
3. Localização: a de **menor latência** (Brasil). Sistema: o padrão (Ubuntu). O backup diário automático não precisa marcar.
4. Pague e espere o painel mostrar a VPS pronta.

Você também precisa de um **domínio** seu (dá para comprar na própria Hostinger). A prévia entra como subpasta dele.

## 2. Ligar o Claude Code à sua conta Hostinger

1. No painel da Hostinger (hPanel), menu da esquerda → **API**. Aparecem as opções Claude Code, Codex, Cursor e VS Code.
2. Escolha **Claude Code → configuração manual** e copie o comando. É este:
   ```
   /plugin install hostinger@claude-plugins-official
   ```
3. Cole no Claude Code. Na lista, escolha o plugin **"por Hostinger"** (o oficial), clique em **Adicionar** e faça o login na sua conta Hostinger no navegador para autorizar.
   No app do Claude, o mesmo plugin pode aparecer como um card **"Hostinger Connector"**: instale por ele.
4. Se depois o agente disser que não enxerga o plugin, feche e abra o Claude Code de novo na pasta da aula.

## 3. Pedir a publicação

Depois que o site estiver pronto e otimizado, mande:

```
Ótimo. Agora vamos subir esse site como prévia dentro do meu domínio <seudominio.com.br>, numa subpasta, para eu mandar ao cliente.
```

Na aula, o pedido foi junto com o comando do plugin; depois de instalar e autorizar, foi só responder "Instalei, pode publicar".

Ele vai perguntar duas coisas:

- **Subpasta ou subdomínio?** Responda **subpasta** (ex.: `/previa/nome-do-cliente/`). Não mexe em DNS e serve para os próximos clientes.
- **WhatsApp e telefone do cliente:** numa prévia que fica no SEU domínio, escolha **travar com aviso**. Quem clicar vê uma janela dizendo que o site é demonstrativo, e o cliente não recebe mensagem de quem estava só olhando.

O agente localiza o domínio, cria a subpasta, envia os arquivos e confere no ar.

Se o seu domínio estiver só registrado na Hostinger e o site rodar em outro servidor, o agente avisa e pergunta como publicar (por exemplo, por SSH na sua VPS). Só autorize se o servidor for seu.

## 4. O que a prévia precisa ter (confira)

- Caminhos relativos (funciona dentro de subpasta, sem imagem quebrada).
- Selo **"Site demonstrativo"** na abertura e nota no rodapé: não é o site oficial do negócio.
- WhatsApp e telefone abrindo o aviso, não o contato real.
- `noindex` na página e no servidor (`X-Robots-Tag` no `.htaccess`): a prévia fica fora do Google.
- Sem dados estruturados (JSON-LD) do negócio, porque o domínio não é dele.
- Cache longo em imagens/fontes e HTML sem cache.

## 5. Medir

Abra a prévia no celular e meça em https://pagespeed.web.dev (Celular). Na aula deu 99 a 100 em desempenho, 100 em acessibilidade e 100 em boas práticas. O **SEO fica baixo de propósito**: é o `noindex` que mantém a prévia fora do Google. No domínio do cliente, sem `noindex`, a skill `site-otimizado` leva o SEO a 100.

## Antes de publicar no domínio do cliente

- **Autorização das fotos.** As fotos são do Instagram dele: peça autorização por escrito antes de publicar no domínio do cliente.
- Troque o aviso pelos links reais de WhatsApp e telefone, tire o `noindex` e o selo de demonstrativo.
