# Connect-art

Loja de camisetas psicodélicas com visual neon sci-fi alienígena. Next.js (App Router), TypeScript, Tailwind CSS 4 e Mercado Pago (Checkout Pro).

## Fluxo de compra

1. **Home** → escolha uma camiseta na grade de produtos
2. **Página do produto** (`/produto/[slug]`) → escolha o tamanho e clique em **"Personalizar e comprar"**
3. **Personalização** (`/personalizar/[slug]?size=M`) → escolha estampa, cor da camiseta, posição da estampa e observações para o artesão
4. **Carrinho** (`/carrinho`) → revise os itens personalizados
5. **Checkout** (`/checkout`) → pague com Pix ou cartão via Mercado Pago

## Personalização (feito à mão sob encomenda)

Cada peça é personalizada antes de ir para o carrinho:

- **Estampa**: 12 opções psicodélicas e sci-fi (nebulosa, olho-cosmico, onda-fractal, girassol-acido, mandala-orbital, espiral-cromatica, buraco-negro, galaxia-espiral, portal-dimensional, nebulosa-orion, singularidade, warp-speed)
- **Cor da camiseta**: preta, branca, cinza, off-white
- **Posição da estampa**: frente, costas ou frente e costas (+R$ 15,00)
- **Observações**: campo opcional (máx. 300 caracteres) para o artesão

## Rodar

```bash
npm install
cp .env.local.example .env.local   # no Windows: copy .env.local.example .env.local
npm run dev
```

Abra http://localhost:3000.

## Antes de vender

1. Crie uma conta no Mercado Pago e copie o access token para `MERCADOPAGO_ACCESS_TOKEN` no `.env.local`.
2. Troque o número em `src/components/WhatsAppButton.tsx` (`WHATSAPP_PHONE`).
3. Coloque as fotos das camisetas em `public/products/` e troque os desenhos por `next/image` (veja os comentários TODO).
4. Coloque as imagens das estampas em `public/stamps/` (atualmente usam placeholders com gradiente).
5. Em produção, defina `NEXT_PUBLIC_BASE_URL` com o endereço do site e cadastre o webhook (`/api/webhook`) no painel do Mercado Pago, com `MERCADOPAGO_WEBHOOK_SECRET`.

O preço e o estoque são sempre lidos de `src/data/products.ts` no servidor. O navegador só informa qual camiseta e quantas.

## Segurança

- Não commite arquivos `.env*` ou credenciais.
- Tokens do Mercado Pago ficam apenas no ambiente de produção.
- Veja `CONTRIBUTING.md` para padrão de commits e templates de PR/issue.
