# Presenças e artigos apresentados: desenho

Estado: revisto a 2 de dezembro. Branch `presencas`. Conferência a 16 de dezembro de 2026.

## Objetivo

Quem assiste consegue abrir cada artigo apresentado e, se o texto não responder a uma dúvida, enviá-la ao autor. A organização regista as faltas de quem apresenta e exporta-as.

## Âmbito

Incluído: inscrição de quem assiste, registo de entrada no dia, publicação automática dos artigos, perguntas aos autores por email e um painel de administração para imprevistos. Tudo no site atual e reutilizável em edições futuras.

Excluído: inscrição e presença de quem apresenta, acesso do docente ao sistema, submissão ou revisão de artigos (continuam no HotCRP), contas de utilizador e respostas publicadas no site.

Falha se um email de autor chegar ao browser, se os artigos forem visíveis sem inscrição ou se o administrador tiver de intervir num dia sem imprevistos.

## Funcionamento

1. Inscrição aberta: nome, email e se vai assistir. Um registo por email; repetir muda a resposta e reenvia a ligação, sem alterar o nome. O email não é verificado. A ligação segue por email; só aparece no ecrã, a quem se inscreve pela primeira vez, se o envio falhar. Há um máximo de 1000 inscrições.
2. Entrada na sala, só no dia da conferência: o QR code projetado, ou o código de 6 dígitos escrito à mão, regista a chegada de quem tem ligação pessoal e inscreve com nome e email quem não a tem. Um email já inscrito não recebe a ligação no ecrã, só por email. O código é o mesmo durante todo o dia da conferência, por decisão da organização, e o QR code pode ser impresso.
3. Publicação: cada artigo aparece quando chega a sua hora, só a quem está inscrito. Presume-se que quem apresenta está presente. Os artigos acumulam-se por ordem de hora.
4. Perguntas, só para artigos disponíveis: o autor recebe a dúvida com o nome e o email da inscrição e responde diretamente.
5. Administração: assinalar «Faltou», o que retira o artigo, e escolher outro para essa hora; mudar horas (uma hora ocupada troca os dois artigos); copiar a ligação de uma pessoa; apagar inscrições; verificar a configuração; exportar CSV.

Limite aceite: quem tiver o código ou uma fotografia do QR code pode, no dia, registar a entrada sem estar na sala.

## Páginas

| Rota PT | Rota EN | Conteúdo |
|---|---|---|
| `/apresentacoes/` | `/en/presentations/` | artigos disponíveis, a quem está inscrito |
| `/apresentacoes/inscricao/` | `/en/presentations/sign-up/` | inscrição |
| `/apresentacoes/presenca/` | `/en/presentations/check-in/` | entrada na sala |
| `/apresentacoes/ecra/` | só PT | QR e código para projetar (admin) |
| `/apresentacoes/admin/` | só PT | painel (admin) |

O ecrã e o painel ficam fora da tabela de rotas, que exige PT e EN. A página dos artigos está no menu; o ecrã e o painel levam `noindex`.

Cada artigo mostra hora, título, nome e resumo. Uma seta (`<details>`) abre a ligação para o PDF e o formulário de pergunta. A lista atualiza-se sozinha a cada 30 a 60 segundos, com um botão para pausar a atualização.

## Abordagens

- Google Apps Script com folha de cálculo: sem custos nem dependências e independente da Vercel, mas lento, com limite diário de emails e com o servidor fora do repositório.
- Funções na Vercel, base de dados e serviço de email (escolhida): fica no repositório, é mais rápida e serve edições futuras. Depende do acesso ao projeto Vercel e da configuração de chaves.
- Supabase: base de dados e autenticação prontas, com conta adicional, regras de acesso a configurar e email à parte.

Escolha da organização: a segunda.

## Técnica

- Site Astro continua estático; só as rotas `/api/*` correm no servidor (`@astrojs/vercel`, `prerender = false`).
- Base de dados Redis (Upstash, através da Vercel), usada por HTTP com `fetch`. O estado é um único documento JSON, gravado só se não tiver mudado entretanto. Sem base de dados configurada, em desenvolvimento os dados ficam em memória.
- Email por SMTP (Gmail) com `nodemailer`. Sem credenciais, em desenvolvimento o email é escrito no registo do servidor.
- Segredos só em variáveis de ambiente: `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `SMTP_USER`, `SMTP_PASS`, `ADMIN_PASSWORD` (12 caracteres ou mais), `CHECKIN_SECRET` (32 ou mais). Opcionais: `EMAIL_FROM`, `EMAIL_TEST_TO`, `SITE_URL` e `PRESENTATIONS_DATE`.
- Dependências novas: `@astrojs/vercel`, `qrcode` e `nodemailer`.
- JavaScript no browser apenas nestas páginas, justificado por dados que mudam durante o evento.
- Fuso `Europe/Lisbon`.

### Dados

Artigos, em ficheiro lido só pelo servidor: `id`, `lang`, `titleLang`, `title`, `authors`, `abstract`, `email`, `pdf`, `slot`. O email nunca é devolvido pela API de artigos. Os PDF têm nome aleatório.

Horário, em configuração: 16 de dezembro, das 17:30 às 23:00, em intervalos de 10 minutos.

Estado guardado na base de dados:

- `attendees`: `id`, `name`, `email` (único), `going`, `token`, `arrivedAt`, `createdAt`.
- `program`: por artigo, só o que o painel alterou (`slot`, `absent`).

As perguntas não são guardadas: seguem por email para o autor.

### API

| Pedido | Função |
|---|---|
| `POST /api/register` | inscrição |
| `POST /api/checkin` | entrada na sala, com o código |
| `POST /api/presentations` | artigos disponíveis, com a ligação pessoal ou sessão de administrador |
| `POST /api/question` | pergunta ao autor |
| `GET /api/screen` | código atual (admin) |
| `/api/admin/*` | sessão, alterações e CSV |

## Segurança e dados pessoais

- A palavra-passe é verificada no servidor, que cria um cookie assinado, `HttpOnly`, `Secure` e `SameSite=Strict`.
- Validação de todos os campos no servidor; limite de pedidos e campo armadilha na inscrição e nas perguntas.
- O formulário de inscrição indica para que servem o nome e o email. Proposta: apagar os dados depois de deixarem de ser precisos.
- Os autores consentiram a publicação dos artigos, segundo a organização.

## Acessibilidade e língua

WCAG 2.2 AA, como o resto do site. Páginas públicas em PT e EN. A declaração de acessibilidade tem de ser revista com as páginas novas.

## Por confirmar

- Acesso ao projeto Vercel, ou quem configura a base de dados e as variáveis.
- Artigos aceites e PDF finais.
- Limite diário de envio da conta de email.
