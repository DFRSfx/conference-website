Olá Dário. A página de presenças e apresentações está feita na branch `presencas` e falta só a configuração, que depende do teu acesso. Se quiseres ajuda de um assistente, podes colar-lhe esta mensagem.

Contexto: site Astro estático na Vercel (projeto conference-website, iscct.islagaia.net). A branch acrescenta o adaptador `@astrojs/vercel` e uma única função, `/api`. Precisa de uma base de dados Redis, de um serviço de email e de variáveis de ambiente.

1. **Base de dados.** Na Vercel, em Storage, adicionar Upstash for Redis (plano gratuito) ao projeto, em Production e Preview. O código aceita `KV_REST_API_URL` e `KV_REST_API_TOKEN` ou `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN`.

2. **Email e domínio.** Criar conta no Resend, adicionar um domínio ou subdomínio de envio (por exemplo de `islagaia.net`, cujo DNS está na Amen), criar os registos DNS que o Resend indicar e gerar uma chave de API só de envio. Confirmar que os limites do plano gratuito chegam para as inscrições e para as perguntas do dia.

3. **Variáveis de ambiente** (Production e Preview):

| Nome | Valor |
|---|---|
| `EMAIL_API_KEY` | chave do Resend |
| `EMAIL_FROM` | por exemplo `ISCCT2026 <presencas@dominio-verificado>` |
| `ADMIN_PASSWORD` | palavra-passe longa e aleatória, para o painel |
| `CHECKIN_SECRET` | resultado de `openssl rand -hex 32` |
| `REGISTRATION_KEY` | resultado de `openssl rand -hex 8`; vai na ligação de inscrição |
| `SITE_URL` | só em Preview: o endereço da pré-visualização |
| `PRESENTATIONS_DATE` | opcional, para ensaiar noutro dia (`AAAA-MM-DD`); apagar depois |

A palavra-passe tem de ter 12 caracteres ou mais, o `CHECKIN_SECRET` 32 e a chave de inscrição 8; com menos, a API considera-se não configurada.

As chaves não devem ir para o repositório nem para conversas. A palavra-passe do painel partilha-se em privado com quem o vai usar.

4. **Pré-visualização.** Nos pull requests anteriores a Vercel bloqueou o deployment porque a conta `machaozzz` não tem acesso ao projeto. É preciso autorizá-lo ou dar esse acesso. O `vercel.json` deixou de definir `outputDirectory`, porque o adaptador gera `.vercel/output`; vale a pena confirmar que a pré-visualização serve as páginas e que `/api/presentations/` responde.

5. **Verificação** depois do deployment: entrar em `/apresentacoes/admin/`, copiar a ligação de inscrição, inscrever um teste, confirmar que o email chega, abrir o ecrã do QR code, marcar presença no telemóvel, ver o artigo em `/apresentacoes/`, enviar uma pergunta, exportar o CSV e apagar o teste no painel.

Em produção, sem a base de dados ou sem as variáveis, a API recusa os pedidos em vez de perder dados.

Para testar as perguntas, o artigo usado em `src/server/articles.json` precisa temporariamente de um campo `email` com um endereço vosso, a retirar antes do merge. Convém ter a configuração pronta até 3 de dezembro.

Depois das notas lançadas, apagar a chave `presentations:state` na base de dados elimina os dados pessoais.

Nota à parte: o `astro.config.mjs` indica `https://iscct.islagaia.pt` como endereço do site, que não resolve no DNS. O publicado é `.net`.
