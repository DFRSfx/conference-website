# Presenças e artigos apresentados: desenho

Estado: aprovado. Branch `presencas`. Conferência a 16 de dezembro de 2026.

## Objetivo

Quem assiste consegue abrir cada artigo apresentado e, se o texto não responder a uma dúvida, enviá-la ao autor. As presenças contam para a nota da disciplina; a organização exporta-as e entrega-as ao docente.

## Âmbito

Incluído: inscrição para apresentar, presença no próprio dia, publicação automática dos artigos, perguntas aos autores por email e um painel de administração para imprevistos. Tudo no site atual e reutilizável em edições futuras.

Excluído: acesso do docente ao sistema, submissão ou revisão de artigos (continuam no HotCRP), contas de utilizador e respostas publicadas no site.

Falha se alguém ausente ficar presente sem colaboração de quem está na sala, se um email de autor chegar ao browser ou se o administrador tiver de intervir num dia sem imprevistos.

## Funcionamento

1. Inscrição, só com a ligação partilhada pela organização, que leva uma chave: nome, email, artigo e uma hora livre. Intervalos de 10 minutos, com uma inscrição por intervalo, por artigo e por email; a base de dados garante as três unicidades. Não se verifica se o email é o do autor: os enganos são corrigidos pelo administrador. Segue um email com a ligação pessoal, reenviado se o pedido se repetir. Quem acaba de se inscrever vê também a ligação no ecrã, para a presença não depender da entrega do email.
2. Presença, só no dia da conferência: a pessoa abre a ligação pessoal no telemóvel, que guarda a identificação, e lê o QR code do ecrã da sala. Em alternativa escreve, na página da ligação pessoal, o código de 6 dígitos mostrado ao lado. Se a leitura abrir um browser sem a identificação, a página pede essa ligação. O código muda a cada minuto e o servidor aceita o atual e o anterior.
3. Publicação: o artigo aparece quando há presença e a hora do intervalo já passou. Com presença posterior à hora, aparece de imediato. Os artigos acumulam-se, por ordem de hora. Sem presença não aparece e nada se assume.
4. Perguntas, só para artigos disponíveis: nome, email e dúvida. O autor recebe o email com resposta dirigida a quem perguntou.
5. Administração: alterar a hora (por exemplo, mover alguém para um intervalo livre), marcar ou anular presença, corrigir ou apagar uma inscrição e exportar CSV.

Limite aceite: quem está na sala pode transmitir o código, nesse minuto, a um colega ausente.

## Páginas

| Rota PT | Rota EN | Conteúdo |
|---|---|---|
| `/apresentacoes/` | `/en/presentations/` | artigos disponíveis |
| `/apresentacoes/inscricao/` | `/en/presentations/sign-up/` | inscrição |
| `/apresentacoes/presenca/` | `/en/presentations/check-in/` | ligação pessoal e código |
| `/apresentacoes/ecra/` | só PT | QR e código para projetar (admin) |
| `/apresentacoes/admin/` | só PT | painel (admin) |

As três primeiras entram em `hiddenRoutes`. O ecrã e o painel ficam fora da tabela de rotas, que exige PT e EN. Nenhuma aparece no menu ou no sitemap e todas levam `noindex`. Quem tiver o endereço abre as páginas públicas.

Cada artigo mostra hora, título, nome e resumo. Uma seta (`<details>`) abre a ligação para o PDF e o formulário de pergunta. A lista atualiza-se sozinha a cada 30 a 60 segundos, com um botão para pausar a atualização.

## Abordagens

- Google Apps Script com folha de cálculo: sem custos nem dependências e independente da Vercel, mas lento, com limite diário de emails e com o servidor fora do repositório.
- Funções na Vercel, base de dados e serviço de email (escolhida): fica no repositório, é mais rápida e serve edições futuras. Depende do acesso ao projeto Vercel e da configuração de chaves.
- Supabase: base de dados e autenticação prontas, com conta adicional, regras de acesso a configurar e email à parte.

Escolha da organização: a segunda.

## Técnica

- Site Astro continua estático; só as rotas `/api/*` correm no servidor (`@astrojs/vercel`, `prerender = false`).
- Base de dados Redis (Upstash, através da Vercel), usada por HTTP com `fetch`. O estado é um único documento JSON, gravado só se não tiver mudado entretanto. Sem base de dados configurada, em desenvolvimento os dados ficam em memória.
- Email por um serviço com API HTTP (proposta: Resend, chamado com `fetch`). Sem chave configurada, o email é escrito no registo do servidor, para desenvolvimento local.
- Segredos só em variáveis de ambiente: `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `EMAIL_API_KEY`, `EMAIL_FROM`, `ADMIN_PASSWORD` (12 caracteres ou mais), `CHECKIN_SECRET` (32 ou mais), `REGISTRATION_KEY` (8 ou mais). Opcionais: `SITE_URL` e `PRESENTATIONS_DATE`.
- Dependências novas: `@astrojs/vercel` e `qrcode`.
- JavaScript no browser apenas nestas páginas, justificado por dados que mudam durante o evento.
- Fuso `Europe/Lisbon`.

### Dados

Artigos, em ficheiro lido só pelo servidor: `id`, `lang`, `title`, `authors`, `abstract`, `email`, `pdf`. `lang` é a língua do título e do resumo, marcada na página. O email nunca é devolvido pela API. Os PDF têm nome aleatório e o endereço só é revelado quando o artigo fica disponível.

Horário, em configuração: 16 de dezembro, das 17:30 às 22:50, em intervalos de 10 minutos.

Estado guardado na base de dados:

- `regs`: `id`, `article` (único), `slot` (único), `name`, `email` (único), `token`, `presentAt`, `createdAt`.

As perguntas não são guardadas: seguem por email para o autor.

### API

| Pedido | Função |
|---|---|
| `GET /api/presentations` | artigos disponíveis |
| `POST /api/slots` | artigos e intervalos por escolher, com a chave |
| `POST /api/register` | inscrição |
| `POST /api/checkin` | `token` e `code` |
| `POST /api/question` | pergunta ao autor |
| `GET /api/screen` | código atual (admin) |
| `/api/admin/*` | sessão, alterações e CSV |

## Segurança e dados pessoais

- A palavra-passe é verificada no servidor, que cria um cookie assinado, `HttpOnly`, `Secure` e `SameSite=Strict`.
- Validação de todos os campos no servidor; limite de pedidos e campo armadilha na inscrição e nas perguntas.
- O formulário de inscrição indica que nome, email e presença servem para a avaliação. Proposta: apagar os dados depois de lançadas as notas.
- Os autores consentiram a publicação dos artigos, segundo a organização.

## Acessibilidade e língua

WCAG 2.2 AA, como o resto do site. Páginas públicas em PT e EN. A declaração de acessibilidade tem de ser revista com as páginas novas.

## Divisão do trabalho (proposta)

O modelo de dados e a API fazem-se primeiro, em conjunto. Depois:

- Pessoa 1: base de dados, API, inscrição, email e painel de administração.
- Pessoa 2: lista pública, formulário de pergunta, ecrã do QR e página de presença.

## Por confirmar

- Há artigos com mais de um autor? Se houver, falta definir como conta a presença de cada coautor, porque o desenho regista uma pessoa por artigo.
- Acesso ao projeto Vercel, ou quem configura a base de dados e as variáveis.
- Domínio de envio dos emails e quem altera o respetivo DNS.
- Artigos aceites (decisões a 3 de dezembro) e PDF finais (10 de dezembro).
- Limites atuais dos planos gratuitos da base de dados e do serviço de email.

## Ao critério de quem implementa

Estrutura dos ficheiros, esquema SQL, textos da interface e pormenores visuais, seguindo o desenho existente.
