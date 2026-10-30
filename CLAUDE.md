# Conferência MI 2026
Site estático de conferência (cadeira Metodologias de Investigação). Prioridade: velocidade e acessibilidade.

## Stack
- Astro (output estático), CSS puro com variáveis, sem Tailwind
- Conteúdo em src/content/ (JSON/Markdown): speakers, programa, datas
- Idioma: PT-PT and EN

## Comandos
- Dev: npm run dev
- Verificar: npm run build && npx astro check

## Regras
- Zero JS por defeito. Ilhas só com client:visible/idle e com justificação.
- Imagens com <Image> do Astro, AVIF/WebP, width/height definidos.
- Fontes em self-hosting, sem Google Fonts.
- HTML semântico, contraste AA, navegação por teclado.
- Não instalar dependências sem perguntar.