# Apresentações: contexto

Trabalho na branch `presencas`. Desenho em `docs/superpowers/specs/2026-11-26-presencas-design.md`. Conferência a 16 de dezembro de 2026.

## O que faz

Quem quer assistir inscreve-se com nome e email, indica se vai ou não e recebe uma ligação pessoal. Cada artigo aparece à hora da sua apresentação a quem está inscrito, que pode enviar uma pergunta ao autor por email. No dia, o QR code projetado na sala regista a entrada e inscreve na hora quem ainda não o fez.

Quem apresenta não se inscreve nem marca presença: conta a lista de artigos. Se faltar, assinala-se «Faltou» no painel e escolhe-se o artigo que passa para essa hora. O CSV tem as apresentações, com as faltas, e os assistentes.

## Estado

Código testado em local, sem base de dados nem email reais. Falta a configuração descrita em `docs/presencas/dario.md`.

## Executar

Node 22.23.4 ou superior.

```bash
npm ci
npm test
npm run test:api
npx astro check
npm run dev
```

As perguntas não ficam guardadas. `test:api` arranca um servidor próprio na porta 4399, sem base de dados nem email. As mesmas verificações correm em cada pull request (`.github/workflows/ci.yml`).

Com `EMAIL_TEST_TO` definido, todos os emails vão para esse endereço. O botão «Verificar configuração» do painel testa a base de dados, a conta de email, a data e os artigos.

Em desenvolvimento, sem variáveis de ambiente: dados em memória (perdem-se ao reiniciar), emails escritos no terminal (ou em `npx astro dev logs`), palavra-passe do painel `admin`. Os endereços dos autores em `articles.json` são reais: com `SMTP_USER` e `SMTP_PASS` definidos, uma pergunta de teste chega ao autor.

A entrada na sala só é aceite na data do evento. Para experimentar noutro dia: `PRESENTATIONS_DATE=AAAA-MM-DD npm run dev`. Os artigos só aparecem depois da respetiva hora.

| Página | Endereço |
|---|---|
| Inscrição | `/apresentacoes/inscricao/` |
| Entrada na sala | `/apresentacoes/presenca/` |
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

## Por fazer

1. Configuração e pré-visualização (Dário), seguidas de um teste completo.
2. PDF dos artigos, em `public/apresentacoes/`, com nome difícil de adivinhar. Cada entrada de `src/server/articles.json` indica o seu em `pdf`:

```json
[{ "id": "a01", "lang": "en", "title": "Título", "authors": "Nome", "abstract": "Resumo", "email": "autor@example.org", "slot": "17:30", "pdf": "k3j9x2-a01.pdf" }]
```

`lang` (`pt` ou `en`) é a língua do resumo e `titleLang` a do título, quando difere.

3. Confirmar os artigos. A lista tem 25 e 24 têm autor, email e hora (lista de 2 de dezembro e respostas ao formulário de disponibilidade). A submissão 20 não consta da lista e parece de teste. Algumas horas ficaram fora da disponibilidade indicada no formulário.
4. Experimentar num telemóvel real, em iPhone e Android: inscrição pela ligação partilhada, ligação recebida por email e leitura do QR code, que pode abrir um browser sem a identificação guardada. Nesse caso a página pede nome e email, ou o código escreve-se na página da ligação pessoal.
5. Repetir a auditoria automática de acessibilidade nas páginas de inscrição e de entrada na sala.
6. No dia, iniciar sessão no painel antes de começar e abrir o ecrã do QR code.

## Regras do projeto

Seguir o `CLAUDE.md` e o `PRODUCT.md`: não inventar factos, não acrescentar dependências sem perguntar, WCAG 2.2 AA, PT e EN. Commits e pull requests só quando pedidos e sem linhas de coautoria.

## Limitações conhecidas

- O código da sala é o mesmo durante todo o dia: quem tiver uma fotografia do QR code regista a entrada sem lá estar. Muda com a data da conferência ou com o `CHECKIN_SECRET`.
- A ligação pessoal segue por email e só aparece no ecrã se o envio falhar; nesse caso, e na entrada com o código da sala, o endereço não é verificado. Os registos indevidos apagam-se no painel.
- No máximo 1000 inscrições e 400 emails com ligação por dia.
- Repetir a inscrição muda a resposta, mas não o nome. Para o corrigir, apaga-se o registo no painel e a pessoa inscreve-se de novo.
- `npm audit` assinala `path-to-regexp`, dependência de `@astrojs/vercel`, sem correção compatível com o Astro 7 à data de 26 de novembro.
