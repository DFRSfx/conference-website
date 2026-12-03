Olá Dário. A página de apresentações está na branch `presencas` (PR https://github.com/DFRSfx/conference-website/pull/15) e falta a configuração, que depende das tuas chaves e do teu acesso à Vercel. Podes colar esta mensagem ao teu assistente, mas as chaves escreve-as só nos painéis, nunca na conversa nem no repositório.

**Contexto.** Site Astro estático na Vercel (projeto conference-website, iscct.islagaia.net), conferência a 16 de dezembro. A branch acrescenta `@astrojs/vercel` e uma única função, `/api`. Quem assiste inscreve-se, recebe uma ligação por email, vê cada artigo à hora e pergunta ao autor. Detalhes em `docs/presencas/contexto.md`. Não juntes o PR antes de passar a verificação abaixo.

**Para o assistente.** Não faças merge nem alterações à branch sem o Dário pedir. Não peças nem mostres valores de chaves. Os emails em `src/server/articles.json` são de pessoas reais: nenhum ensaio sem `EMAIL_TEST_TO` definido.

## 1. Vercel

- Dar à conta `machaozzz` acesso ao projeto, ou autorizar os seus deployments (hoje a verificação da Vercel no PR falha por isso).
- Storage: adicionar Upstash for Redis (plano gratuito) em Production e Preview. O código aceita `KV_REST_API_URL`/`KV_REST_API_TOKEN` ou `UPSTASH_REDIS_REST_URL`/`UPSTASH_REDIS_REST_TOKEN`.

## 2. Email

Conta Gmail com verificação em dois passos e uma palavra-passe de aplicação. Confirmar o limite diário de envio da conta: o código envia no máximo 400 ligações pessoais por dia, além das perguntas.

## 3. Variáveis de ambiente

| Nome | Production | Preview | Valor |
|---|---|---|---|
| `SMTP_USER` | sim | sim | endereço da conta |
| `SMTP_PASS` | sim | sim | palavra-passe de aplicação |
| `ADMIN_PASSWORD` | sim | sim, diferente | aleatória, 12 caracteres ou mais |
| `CHECKIN_SECRET` | sim | sim, diferente | `openssl rand -hex 32` |
| `EMAIL_FROM` | opcional | opcional | por omissão `ISCCT2026 <SMTP_USER>` |
| `EMAIL_TEST_TO` | **não** | **sim** | um endereço teu: recebe todos os emails do ensaio |
| `SITE_URL` | não | sim | endereço da pré-visualização |
| `PRESENTATIONS_DATE` | não | no ensaio | dia do ensaio, `AAAA-MM-DD` |

`SMTP_HOST` e `SMTP_PORT` só fora do Gmail. `EMAIL_API_KEY` e `REGISTRATION_KEY`, se existirem, podem ser apagadas. Depois de alterar variáveis é preciso novo deployment.

A pré-visualização guarda os dados numa chave própria da base de dados e não mexe nos do site publicado.

## 4. Ensaio na pré-visualização

Os artigos só aparecem a partir das 17:30, hora de Lisboa, por isso faz o ensaio depois dessa hora, com `PRESENTATIONS_DATE` igual ao dia. Se a Vercel pedir início de sessão para abrir a pré-visualização, os telemóveis de teste também o vão pedir.

1. Entrar em `/apresentacoes/admin/` e carregar em «Verificar configuração». Base de dados e Email têm de estar OK; «Destino dos emails», «Data» e eventualmente «Artigos» são os únicos avisos aceitáveis num ensaio.
2. Copiar a ligação de inscrição e fazer uma inscrição num telemóvel. O email tem de chegar a `EMAIL_TEST_TO` (ver também o spam) e a ligação não deve aparecer no ecrã.
3. Abrir no telemóvel a ligação recebida: a lista mostra os artigos cuja hora já passou, sem nenhum endereço de email.
4. Enviar uma pergunta. Tem de chegar ao endereço de `EMAIL_TEST_TO`, com «[teste, para …]» no assunto.
5. No painel, abrir o ecrã do QR code num computador e lê-lo com a câmara, em iPhone e em Android. Repetir com um telemóvel sem inscrição.
6. Assinalar «Faltou» num artigo, escolher outro para essa hora e confirmar no telemóvel (atualiza em 30 segundos).
7. Exportar o CSV e abri-lo no Excel.
8. Anular as faltas e mudanças e apagar as inscrições de teste.
9. `curl -sI <endereço>/ | grep -iE "x-frame|nosniff|referrer"` deve mostrar os três cabeçalhos definidos em `vercel.json`.

## 5. Publicação

Depois do ensaio e do merge: confirmar que `EMAIL_TEST_TO` e `PRESENTATIONS_DATE` não existem em Production, entrar no painel publicado e carregar em «Verificar configuração». Tudo deve estar OK; a linha «Artigos» conta os que ainda não têm PDF. Só então partilhar a ligação de inscrição.

No dia 16, iniciar sessão no painel antes das 17:30 e abrir o ecrã do QR code. O código não muda durante o dia e pode ser impresso, desde que depois não se altere o `CHECKIN_SECRET`. Se alguém não receber o email, o painel tem «Copiar ligação» em cada inscrição.

Quando os dados deixarem de ser precisos, apagar as chaves `presentations:*` na base de dados.
