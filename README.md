# Connect-art

Loja de camisetas psicodélicas sob encomenda, com visual neon sci-fi alienígena. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 e Mercado Pago (Checkout Pro).

## Como a compra funciona

1. A pessoa escolhe um modelo na home e abre `/personalizar/[slug]`.
2. Nessa tela ela escolhe tamanho, cor da camiseta, estampa, posição (frente ou costas) e quantidade, vendo a prévia mudar na hora.
3. A peça vai para a sacola (`/carrinho`), o pagamento é iniciado em `/checkout` e concluído no Mercado Pago (Pix ou cartão).
4. Após o pagamento, o usuário é redirecionado para `/confirmacao`.

## Rodar em desenvolvimento

```bash
npm install
cp .env.local.example .env.local   # no Windows: copy .env.local.example .env.local
npm run dev
```

Abra http://localhost:3000.

## Antes de vender

1. Crie uma conta no Mercado Pago e coloque o access token em `MERCADOPAGO_ACCESS_TOKEN` no `.env.local`.
2. Troque o número em `src/components/WhatsAppButton.tsx` (`WHATSAPP_PHONE`).
3. Troque os desenhos por fotos reais (`public/products/` e `public/stamps/`). Os pontos estão marcados com TODO no código.
4. Em produção, defina `NEXT_PUBLIC_BASE_URL` com o endereço do site e cadastre o webhook (`/api/webhook`) no painel do Mercado Pago, com `MERCADOPAGO_WEBHOOK_SECRET`.

## Stack tecnológica

| Camada | Tecnologia | Versão |
|--------|-----------|--------|
| Framework | Next.js (App Router) | 16.4.6 |
| UI | React | 19.3.0 |
| Linguagem | TypeScript | 5 |
| Estilização | Tailwind CSS | 4.3.3 (`@tailwindcss/postcss`) |
| Pagamentos | Mercado Pago SDK | 3.6.2 |
| Lint | ESLint | 9 |
| CI/CD | GitHub Actions | — |

## Estrutura do projeto

```
connect-art/
├── .env.local                  # Variáveis de ambiente (não versionar)
├── .env.local.example          # Exemplo de variáveis de ambiente
├── .github/                    # CI, templates, CODEOWNERS, Dependabot
├── public/                     # Arquivos estáticos (SVGs, etc.)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── checkout/route.ts   # POST: cria preferência de pagamento no Mercado Pago
│   │   │   └── webhook/route.ts    # POST: recebe notificações do Mercado Pago
│   │   ├── carrinho/page.tsx       # Página da sacola
│   │   ├── checkout/page.tsx       # Página de pagamento (inicia checkout no MP)
│   │   ├── confirmacao/page.tsx    # Página de confirmação após pagamento
│   │   ├── globals.css             # @import "tailwindcss"; + estilos globais
│   │   ├── layout.tsx              # Layout raiz com fontes e providers
│   │   ├── page.tsx                # Home (apenas botão Comprar)
│   │   ├── produto/[slug]/page.tsx # Página do produto (escolher tamanho)
│   │   └── personalizar/[slug]/page.tsx # Página de personalização
│   ├── components/
│   │   ├── CartProvider.tsx        # Contexto do carrinho (localStorage)
│   │   ├── ClearCartOnMount.tsx    # Limpa carrinho ao entrar na confirmação
│   │   ├── CustomOrder.tsx         # Seção de pedido personalizado na home
│   │   ├── Footer.tsx              # Rodapé
│   │   ├── Header.tsx              # Cabeçalho com contador da sacola
│   │   ├── Hero.tsx                # Seção principal da home
│   │   ├── Perks.tsx               # Diferenciais
│   │   ├── ProductCard.tsx         # Card de produto na grade
│   │   ├── ProductGrid.tsx         # Grade de produtos
│   │   ├── Shirt.tsx               # Componente de camisa (prévia)
│   │   ├── ShirtPreview.tsx        # Pré-visualização da camisa personalizada
│   │   ├── StampGlyph.tsx          # Ícone SVG da estampa
│   │   ├── WhatsAppButton.tsx      # Botão WhatsApp (número trocável)
│   │   └── Personalizador.tsx      # Tela completa de personalização (5 passos)
│   ├── data/
│   │   ├── products.ts             # Catálogo de produtos (preços, variantes, estoque)
│   │   ├── stamps.ts               # 12 estampas disponíveis
│   │   └── customize.ts            # Cores de camiseta, posições, IDs de variante customizada
│   ├── lib/
│   │   ├── cart-text.ts            # Descrição resumida de item do carrinho
│   │   ├── format.ts               # Formatação BRL
│   │   └── mercadopago.ts          # Configuração do cliente Mercado Pago
│   └── types/
│       └── index.ts                # Tipos TypeScript (Product, Variant, CartItem, etc.)
├── next.config.ts                # Configuração Next.js (mínima)
├── postcss.config.mjs            # Configuração Tailwind CSS 4 (@tailwindcss/postcss)
├── tsconfig.json                 # Configuração TypeScript
├── package.json                  # Scripts e dependências
└── eslint.config.mjs             # Regras ESLint (Next.js)
```

## Onde mexer

- **Modelos, preços e estoque:** `src/data/products.ts`
- **Estampas (12 opções):** `src/data/stamps.ts` (nome e cor) e `src/components/StampGlyph.tsx` (desenho SVG)
- **Cores de camiseta e posições:** `src/data/customize.ts`
- **Número do WhatsApp:** `src/components/WhatsAppButton.tsx` (`WHATSAPP_PHONE`)
- **Preço e estoque são sempre lidos do catálogo no servidor** (`src/app/api/checkout/route.ts`). O navegador só informa qual peça e quantas.

## API de checkout (`POST /api/checkout`)

O endpoint recebe uma lista de itens e retorna um `init_point` do Mercado Pago:

```json
{
  "items": [
    { "variantId": "custom:nebulosa:nebulosa:preta:frente:M", "quantity": 2 }
  ]
}
```

Regras importantes:

- Apenas `variantId` e `quantity` são aceitos no body. `unit_price`, `title` e outros campos enviados pelo cliente são **ignorados** — preço, nome e estoque vêm sempre do catálogo do servidor.
- `variantId` pode ser:
  - `custom:<slug>:<stampId>:<cor>:<posicao>:<tamanho>` para camisetas personalizadas.
  - `prod_001-preta-frente-custom` (formato antigo, retorna 400).
- Quantidade mínima: 1. Máximo por linha: 10.
- Respostas HTTP:
  - `200` com `{ init_point }` — pagamento criado com sucesso (se o token do Mercado Pago for válido).
  - `400` — dados inválidos (estampa inexistente, quantidade fora do limite, formato antigo, etc.).
  - `409` — estoque insuficiente.
  - `500` — erro ao criar pagamento no Mercado Pago (ex: token inválido).

## Webhook (`POST /api/webhook`)

Recebe notificações do Mercado Pago. Valida a assinatura (`x-signature`) usando `MERCADOPAGO_WEBHOOK_SECRET`. Quando o pagamento é aprovado, o TODO em `src/app/api/webhook/route.ts` é o ponto para baixar estoque e marcar o pedido como pago.

## Variáveis de ambiente

| Variável | Obrigatório | Descrição |
|----------|-------------|-----------|
| `MERCADOPAGO_ACCESS_TOKEN` | Sim | Access token do Mercado Pago |
| `NEXT_PUBLIC_BASE_URL` | Não (obrigatório em produção) | URL base da aplicação (ex: `https://sua-loja.com`) |
| `MERCADOPAGO_WEBHOOK_SECRET` | Não (dev) / Sim (prod) | Segredo para validar assinatura do webhook |

## Comandos úteis

```bash
npm run dev     # Servidor de desenvolvimento (http://localhost:3000)
npm run build   # Build de produção
npm run start   # Servidor de produção (após build)
npm run lint    # Linter (ESLint)
npx tsc --noEmit # Verificação de tipos TypeScript
```

## Padrão de commits

Este projeto utiliza [Conventional Commits](https://www.conventionalcommits.org/). Exemplos:

```
feat: adiciona página de personalização da camiseta
fix: corrige preço do checkout para estampa dupla
docs: atualiza README com instruções de deploy
chore: ajusta .gitignore
```

Tipos permitidos: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.

## Segurança

Não commite arquivos `.env*` ou credenciais. Tokens de acesso do Mercado Pago devem ficar apenas no ambiente de produção.

## Deploy

O projeto está configurado para deploy no Vercel ou qualquer plataforma que suporte Next.js. Certifique-se de definir todas as variáveis de ambiente no painel da plataforma antes de fazer o deploy.