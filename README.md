# Connect-art

Loja de camisetas psicodélicas sob encomenda, com visual neon sci-fi alienígena. Next.js (App Router), TypeScript, Tailwind CSS 4 e Mercado Pago (Checkout Pro).

## Como a compra funciona

1. A pessoa escolhe um modelo na home e abre `/personalizar/[slug]`.
2. Nessa tela ela escolhe tamanho, cor da camiseta, estampa, posição (frente ou costas) e quantidade, vendo a prévia mudar na hora.
3. A peça vai para a sacola, e o pagamento é feito no Mercado Pago (Pix ou cartão).

## Banco de dados e painel

Os produtos, o estoque, as estampas e os pedidos ficam num banco SQLite (arquivo `data/connect-art.db`, criado e preenchido sozinho na primeira vez que o site abre). O código usa o cliente libSQL, então em produção basta apontar `DATABASE_URL` para um banco Turso, sem mudar o código.

O painel fica em `/admin`. Defina `ADMIN_PASSWORD` no `.env.local` para ativar. Nele você vê os pedidos e muda o status, ajusta preço e estoque e cuida das estampas.

- Pedido pelo site: é gravado como "aguardando pagamento" e o webhook do Mercado Pago marca como pago.
- Pedido pelo WhatsApp: é gravado como "aguardando contato" e você marca como pago no painel.
- O estoque baixa uma vez quando o pedido vira "pago" (ou "enviado") e volta se ele for cancelado.

## Rodar

```bash
npm install
cp .env.local.example .env.local   # no Windows: copy .env.local.example .env.local
npm run dev
```

Abra http://localhost:3000.

## Antes de vender

1. Crie uma conta no Mercado Pago e coloque o access token em `MERCADOPAGO_ACCESS_TOKEN` no `.env.local`.
2. Troque o número em `src/components/WhatsAppButton.tsx` (`WHATSAPP_PHONE`).
3. Troque os desenhos por fotos reais (`public/products/` e `public/stamps/`). Os pontos estão marcados com TODO.
4. Em produção, defina `NEXT_PUBLIC_BASE_URL` com o endereço do site e cadastre o webhook (`/api/webhook`) no painel do Mercado Pago, com `MERCADOPAGO_WEBHOOK_SECRET`.

## Onde mexer

- Preços, estoque e estampas: pelo painel (`/admin`). Os dados iniciais ficam em `src/data/seed.ts`
- Desenhos das estampas: `src/components/StampGlyph.tsx`
- Cores de camiseta e posições: `src/data/customize.ts`

O preço, o nome e o estoque são sempre lidos do banco no servidor (`src/app/api/checkout/route.ts`). O navegador só informa qual peça e quantas.
