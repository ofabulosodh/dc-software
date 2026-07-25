# DC Software — Cinematic Redesign

Reconstrução institucional da DC Software em Next.js, TypeScript e Tailwind CSS.

## Execução local

1. Instale as dependências com `npm install`.
2. Copie `.env.example` para `.env.local` e preencha somente as integrações que serão usadas.
3. Execute `npm run dev`.
4. Acesse `http://localhost:3000`.

Sem credenciais de e-mail ou OpenAI, o site mantém o fallback público para o backend da Aura e para o WhatsApp.

## Qualidade

- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run build`
- `npm run check`

## Estrutura anterior

O site HTML/CSS/JavaScript original está preservado integralmente em `legacy-static/`. O backend Express original continua em `backend/` e foi mantido por compatibilidade.
