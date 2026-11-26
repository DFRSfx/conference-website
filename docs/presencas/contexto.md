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

1. `src/server/articles.json` tem os títulos e resumos das 22 submissões do ficheiro exportado do HotCRP a 26 de novembro, com `id` igual ao número da submissão (`paper-1`). O ficheiro não inclui os números 8, 13, 22 e 23. O resumo da submissão 20 parece texto de teste. Faltam `authors`, `email` e `pdf` de cada uma e, depois das decisões de 3 de dezembro, retirar as não aceites. Sem `email` o artigo não recebe perguntas. O ficheiro só é lido no servidor:

```json
[{ "id": "a01", "title": "Título", "authors": "Nome", "abstract": "Resumo", "email": "autor@example.org", "pdf": "k3j9x2-a01.pdf" }]
```

Os PDF vão para `public/apresentacoes/`, com nome difícil de adivinhar.

2. Horário definido: das 17:30 às 22:50, em intervalos de 10 minutos (32 lugares; última apresentação às 22:40).
3. Experimentar num telemóvel real. Se a ligação pessoal abrir dentro da aplicação de email, a leitura do QR code pode abrir outro browser; a alternativa é escrever o código na página da ligação.
4. Rever a declaração de acessibilidade (`src/config/accessibility.ts`): indica que o site não tem formulários e não avaliou estas páginas.
5. Artigos com vários autores: o desenho regista uma pessoa por artigo; confirmar com a organização.

## Regras do projeto

Seguir o `CLAUDE.md` e o `PRODUCT.md`: não inventar factos, não acrescentar dependências sem perguntar, WCAG 2.2 AA, PT e EN. Commits e pull requests só quando pedidos e sem linhas de coautoria.

## Limitações conhecidas

- Quem está na sala pode transmitir o código do minuto a um colega ausente.
- Não se verifica se o email da inscrição é o do autor; os enganos corrigem-se no painel.
- `npm audit` assinala `path-to-regexp`, dependência de `@astrojs/vercel`, sem correção compatível com o Astro 7 à data de 26 de novembro.
