# Presenças e apresentações: contexto

Trabalho na branch `presencas`. Desenho aprovado em `docs/superpowers/specs/2026-11-26-presencas-design.md`. Conferência a 16 de dezembro de 2026.

## O que faz

Quem apresenta inscreve-se (artigo e intervalo de 10 minutos), recebe uma ligação pessoal e marca presença no dia com o QR code projetado na sala. Com presença, o artigo aparece à hora marcada e quem assiste pode enviar uma pergunta ao autor por email. O painel de administração corrige imprevistos e exporta o CSV das presenças.

## Estado

Código completo e testado em local, sem base de dados nem email reais. Falta a configuração descrita em `docs/presencas/dario.md`.

## Executar

Node 22.23.4 ou superior.

```bash
npm ci
npm test
npm run dev
```

Em produção a inscrição exige a chave da ligação (`REGISTRATION_KEY`), copiada no painel. As perguntas não ficam guardadas.

Em desenvolvimento, sem variáveis de ambiente: dados em memória (perdem-se ao reiniciar), emails escritos no terminal (ou em `npx astro dev logs`), palavra-passe do painel `admin`.

A presença só é aceite na data do evento. Para experimentar noutro dia: `PRESENTATIONS_DATE=AAAA-MM-DD npm run dev`. Os artigos só aparecem depois da hora do intervalo.

| Página | Endereço |
|---|---|
| Inscrição | `/apresentacoes/inscricao/` |
| Presença | `/apresentacoes/presenca/` |
| Artigos | `/apresentacoes/` |
| Painel | `/apresentacoes/admin/` |
| Ecrã da sala | `/apresentacoes/ecra/` (sessão do painel) |

## Estrutura

- `src/server/logic.ts`: regras, sem rede. Testes em `tests/presentations.test.mjs`.
- `src/server/backend.ts`: variáveis de ambiente, Redis, email e sessão.
- `src/pages/api/[...path].ts`: todos os pedidos. Os endereços levam barra final.
- `src/config/presentations.ts`: data, horas e duração dos intervalos.
- `src/i18n/presentations.ts`: textos PT e EN, incluindo os emails.
- `src/components/views/`, `src/pages/apresentacoes/`, `src/pages/en/presentations/`: páginas.

## Ordem do trabalho

| Quando | Quem | O quê |
|---|---|---|
| Já | Camacho | Enviar a branch e a mensagem `dario.md` |
| Já, em paralelo | Dário | Base de dados, email, domínio, variáveis e pré-visualização |
| Já, em paralelo | Colega | Pontos 2 a 5 abaixo |
| Depois de 3/12 | Ambos | Ponto 1: autores, emails, PDF e artigos aceites |
| Depois do Dário | Ambos | Teste completo na pré-visualização |
| Depois do teste | Equipa | Merge e partilha da ligação de inscrição |
| 16/12 | Quem estiver na sala | Iniciar sessão no painel antes de começar e abrir o ecrã do QR code |

## Por fazer

1. `src/server/articles.json` tem 25 artigos; 24 têm autor, email e hora (lista de 2 de dezembro e respostas ao formulário de disponibilidade). Faltam os PDF. Os resumos das submissões 27, 29 e 31 foram enviados por Dário Soares a 2 de dezembro; a 29 tem título em português (`titleLang`) e resumo em inglês. A submissão 20 não consta da lista e parece de teste. As pessoas não precisam de se inscrever: no painel, "Inscrever a lista" e depois "Enviar ligações por email". O ficheiro só é lido no servidor:

```json
[{ "id": "a01", "lang": "en", "title": "Título", "authors": "Nome", "abstract": "Resumo", "email": "autor@example.org", "pdf": "k3j9x2-a01.pdf" }]
```

`lang` (`pt` ou `en`) é a língua do título e do resumo; a página marca-a para os leitores de ecrã e os testes exigem-na. Já está preenchida nas 22 submissões atuais (todas `en`, exceto a 20).

Os PDF vão para `public/apresentacoes/`, com nome difícil de adivinhar.

2. Horário definido: das 17:30 às 23:00, em intervalos de 10 minutos (33 lugares; última apresentação às 22:50).
3. Experimentar num telemóvel real. Simulado a 30/11 com dois browsers separados (o da aplicação de email e o que o QR code abre): a página pedia para abrir a ligação e ler o QR code outra vez, o que voltava a abrir o outro browser, num ciclo. Os textos (página de presença, email de inscrição e ecrã da sala) indicam agora que, nesse caso, se escreve o código na página da ligação. Falta confirmar num telemóvel real, de preferência na pré-visualização do Dário:
   - Abrir a ligação pessoal a partir da aplicação de email habitual (Mail, Gmail, Outlook) e ler o QR code do ecrã com a câmara.
   - Se abrir outro browser, confirmar que aparece a mensagem nova e que o código escrito na página da ligação regista a presença.
   - Repetir em iPhone e em Android.
4. Declaração de acessibilidade revista a 30/11 (`src/config/accessibility.ts` e `AccessibilityView.astro`): avaliados os critérios dos formulários; o painel de administração e os PDF ficam fora do âmbito. As duas barreiras encontradas foram corrigidas: a lista de artigos tem um botão para pausar a atualização (2.2.2) e cada artigo indica a sua língua (3.1.2). Estado: totalmente conforme. Sem testes com leitores de ecrã.
5. Artigos com vários autores: o desenho regista uma pessoa por artigo; confirmar com a organização. O ficheiro do HotCRP está anonimizado e não diz quantos autores tem cada artigo. A lista pública já mostra `authors` completo e as perguntas vão para `email` do artigo, não para quem se inscreveu. Só a presença é por pessoa. Perguntar à organização se a presença de cada coautor conta para a nota ou só a de quem apresenta:
   - Só quem apresenta: não muda nada. Cada artigo tem uma inscrição e a presença dos coautores, se for precisa, regista-se fora do sistema.
   - Cada coautor: cada um inscreve-se no mesmo artigo e herda a hora da primeira inscrição. Muda `assertFree` e `free` em `logic.ts` (o artigo e a hora deixam de ser únicos por pessoa), `available` passa a mostrar o artigo uma vez, mover a hora no painel move todos e os testes mudam. O CSV continua a ter uma linha por pessoa.

## Regras do projeto

Seguir o `CLAUDE.md` e o `PRODUCT.md`: não inventar factos, não acrescentar dependências sem perguntar, WCAG 2.2 AA, PT e EN. Commits e pull requests só quando pedidos e sem linhas de coautoria.

## Limitações conhecidas

- Quem está na sala pode transmitir o código do minuto a um colega ausente.
- Não se verifica se o email da inscrição é o do autor; os enganos corrigem-se no painel.
- `npm audit` assinala `path-to-regexp`, dependência de `@astrojs/vercel`, sem correção compatível com o Astro 7 à data de 26 de novembro.
