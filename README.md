# Connect-art

Loja de camisetas psicodélicas com visual neon sci-fi alienígena. Next.js (App Router), TypeScript, Tailwind CSS 4 e Mercado Pago (Checkout Pro).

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
4. Em produção, defina `NEXT_PUBLIC_BASE_URL` com o endereço do site e cadastre o webhook (`/api/webhook`) no painel do Mercado Pago, com `MERCADOPAGO_WEBHOOK_SECRET`.

O preço e o estoque são sempre lidos de `src/data/products.ts` no servidor. O navegador só informa qual camiseta e quantas.
