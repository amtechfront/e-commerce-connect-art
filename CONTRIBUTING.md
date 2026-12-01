# Contribuindo com o Connect-art

Obrigado por contribuir com o Connect-art! Este é um projeto de estamparia artesanal Next.js (App Router) com TypeScript, Tailwind CSS e Mercado Pago.

## Como começar

1. Faça um fork do repositório
2. Crie uma branch a partir de `main`: `git checkout -b feat/minha-feature`
3. Instale as dependências: `npm install`
4. Copie o arquivo de exemplo de ambiente: `cp .env.local.example .env.local` e preencha o `MERCADOPAGO_ACCESS_TOKEN`
5. Rode em desenvolvimento: `npm run dev`
6. Abra http://localhost:3000

## Padrão de commits

Este projeto utiliza [Conventional Commits](https://www.conventionalcommits.org/). Exemplos:

```
feat: adiciona página de personalização da camiseta
fix: corrige preço do checkout para estampa dupla
docs: atualiza README com instruções de deploy
chore: ajusta .gitignore
```

Tipos permitidos: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.

## Pull Requests

1. Certifique-se de que `npm run build` passa sem erros
2. Rode `npm run lint` antes de abrir o PR
3. Descreva claramente o que foi alterado e por que
4. Um mantenedor revisará e fará o merge

## Segurança

Não commite arquivos `.env*` ou credenciais. Tokens de acesso do Mercado Pago devem ficar apenas no ambiente de produção.
