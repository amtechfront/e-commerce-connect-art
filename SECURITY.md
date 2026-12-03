# SECURITY.md — Connect-art (versão v4)

## Visão geral

Este documento descreve a arquitetura de segurança do **connect-art**, uma loja virtual de camisetas personalizadas com pagamento via Mercado Pago e painel administrativo para gestão de pedidos, produtos e estampas.

**Stack:** Next.js 16.4.6, React 19.3, TypeScript, Tailwind 4, SQLite local (@libsql/client), Mercado Pago SDK.

**Nível alvo:** criptografia / segurança de alto padrão (inspirado em carteiras/exchanges de criptomoeda), adaptado para uma loja virtual de pequeno porte.

---

## Arquitetura de segurança

### Camada 1 — Cabeçalhos HTTP (`next.config.ts`)

Todos os cabeçalhos de segurança estão configurados globalmente:

| Cabeçalho | Valor | Protege contra |
|-----------|-------|----------------|
| `Content-Security-Policy` | `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.mercadopago.com https://*.mercadolibre.com; connect-src 'self' https://api.mercadopago.com https://*.mercadopago.com; font-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self';` | XSS, injeção de recursos, clickjacking via frame |
| `X-Content-Type-Options` | `nosniff` | MIME-sniffing |
| `X-Frame-Options` | `DENY` | Clickjacking |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Vazamento de referrer |
| `Permissions-Policy` | `geolocation=(), microphone=(), camera=(), payment=()` | Acesso a APIs do navegador |

Rotas de `/api/*` recebem `Cache-Control: no-store, no-cache, must-revalidate, proxy-revalidate` e `Pragma: no-cache`.

### Camada 2 — Autenticação do administrador (`src/lib/auth.ts`)

- **Armazenamento de senha:** `scrypt` (nativo do Node.js) com salt aleatório de 16 bytes e chave derivada de 64 bytes. Formato no `.env.local`: `ADMIN_PASSWORD_HASH=scrypt...x>`. Não armazena senha em texto claro nem SHA-256 simples.
- **Comparação:** `timingSafeEqual` para evitar ataque de timing.
- **Sessão:** Cookie `__Host-admin_session` (prefixo `__Host-` impede envio por subdomínios), `HttpOnly`, `SameSite=Strict`, `Secure=true`, expiração 8 horas, assinado com HMAC-SHA256 usando `ADMIN_SESSION_SECRET` (obrigatório, 32+ caracteres, sem fallback previsível).
- **Controle de acesso:** `requireAdmin()` protege todas as Server Actions do admin e o layout do painel (`src/app/admin/(painel)/layout.tsx`).

### Camada 3 — Webhook do Mercado Pago (`src/app/api/webhook/route.ts`)

- **Assinatura obrigatória:** Se `MERCADOPAGO_WEBHOOK_SECRET` não estiver definido, o webhook retorna **500** e não processa nada. Antes apenas logava um aviso e processava igual.
- **Validação:** HMAC-SHA256 com `timingSafeEqual` sobre `x-signature`, `x-request-id` e `data.id`.
- **Não confia no corpo:** Após validar a assinatura, consulta o pagamento diretamente na API do Mercado Pago (`new Payment(client).get({ id: dataId })`) e atualiza o pedido apenas com o status retornado pelo MP.
- **Idempotência:** O pedido é gravado antes do redirecionamento; o webhook apenas atualiza status.

### Camada 4 — Banco de dados (`src/lib/db.ts`)

- **Desenvolvimento:** SQLite local (`data/connect-art.db`) via `@libsql/client`.
- **Produção:** Turso (`DATABASE_URL` + `DATABASE_AUTH_TOKEN`) com conexão TLS.
- **Queries:** Todas parametrizadas (args bind), sem concatenação de strings SQL → proteção contra SQL injection.
- **Schema:** `products`, `variants`, `stamps`, `orders`, `order_items` com chaves estrangeiras e índices.
- **Seed:** Popula automaticamente se o banco estiver vazio.

### Camada 5 — Checkout e pedidos (`src/app/api/checkout/route.ts`, `src/lib/orders.ts`)

- **Preço e estoque:** Vêm sempre do banco; o cliente envia apenas `variantId` e `quantity`. O servidor valida estoque real e limites (quantidade 1–10).
- **Transações:** Criação de pedido e baixa de estoque em transação ACID.
- **Código do pedido:** `randomBytes(6)` com alfabeto sem caracteres ambíguos, com retry em caso de colisão.

### Camada 6 — WhatsApp (`src/lib/whatsapp.ts`)

- Número de contato para finalização de pedido. (Não é segredo crítico, mas recomendado mover para variável de ambiente se o repositório for público.)

---

## Achados corrigidos na revisão v4

| ID | Severidade | Problema | Correção | Arquivo |
|----|-----------|----------|----------|---------|
| C1 | Crítica | Webhook do MP processado sem assinatura se o segredo não estivesse definido | Assinatura agora **obrigatória**; sem `MERCADOPAGO_WEBHOOK_SECRET` retorna 500 | `src/app/api/webhook/route.ts` |
| C2 | Crítica | Hash de senha admin SHA-256 simples, sem salt, sem work factor | Substituído por `scrypt` com salt aleatório; hash armazenado em `ADMIN_PASSWORD_HASH` | `src/lib/auth.ts` |
| C4 | Alta | Sem cabeçalhos de segurança HTTP | CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy adicionados | `next.config.ts` |
| H2 | Alta | Segredo de sessão com fallback previsível derivado da senha | `ADMIN_SESSION_SECRET` agora obrigatório (32+ chars), sem fallback | `src/lib/auth.ts` |
| H3 | Alta | Cookie da sessão sem flags adequadas em desenvolvimento | `__Host-admin_session`, `Secure=true`, `SameSite=Strict`, `HttpOnly` | `src/lib/auth.ts` |

---

## O que já estava bem (pontos positivos mantidos)

- Queries parametrizadas em todo lugar → sem SQL injection.
- Preço, nome e estoque vêm do banco; o cliente não pode manipular preço no checkout.
- Transações ACID em `createOrder` e `setOrderStatus`.
- HMAC + `timingSafeEqual` na validação da assinatura do Mercado Pago.
- Pedido gravado **antes** do redirecionamento para o MP; webhook consulta a API do MP diretamente.
- Estoque baixado apenas quando pedido é pago/enviado, com proteção contra duplicação (`stock_applied`).
- Código do pedido exclui caracteres ambíguos (`0, O, 1, I, L`).
- `@libsql/client` marcado como `serverExternalPackages` (não entra no bundle do cliente).

---

## O que ainda falta (roadmap — nível criptomoeda)

| Prioridade | Item | Detalhe |
|------------|------|---------|
| 1 | Rate limiting | Login e rotas públicas (`/api/checkout`, `/api/pedido-whatsapp`) sem limite de IP/sessão. |
| 2 | Banco criptografado em repouso | `data/connect-art.db` é um arquivo SQLite comum no disco. Em produção, usar Turso com TLS + auth token, nunca expor o `.db` diretamente. |
| 3 | Auditoria | Log de quem alterou status de pedidos/produtos no admin (quando, qual IP, qual ação). |
| 4 | Dependências | Rodar `npm audit` periodicamente e manter `@libsql/client` e `mercadopago` atualizados. |

---

## Variáveis de ambiente necessárias (`.env.local`)

```env
# Obrigatório — hash gerado com scrypt (veja abaixo)
ADMIN_PASSWORD_HASH=scrypt...n
# Obrigatório — segredo independente de 32+ caracteres aleatórios
ADMIN_SESSION_SECRET=uma_st...n
# Obrigatório para webhook do Mercado Pago
MERCADOPAGO_WEBHOOK_SECRET=seu_we...n
# Opcional — URL pública da loja (para back_urls e notificação do MP)
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# Opcional — banco Turso em produção (desenvolvimento usa SQLite local)
DATABASE_URL=
DATABASE_AUTH_TOKEN=
```

### Como gerar o `ADMIN_PASSWORD_HASH`

```bash
node -e "const {scryptSync, randomBytes} = require('node:crypto'); const salt = randomBytes(16); const key = scryptSync('SUA_SENHA_AQUI', salt, 64); console.log('scrypt:' + salt.toString('hex') + ':' + key.toString('hex'));"
```

Copie a saída para `ADMIN_PASSWORD_HASH` no `.env.local`.

---

## Como testar a segurança

1. Configure o `.env.local` com as variáveis acima.
2. Suba o servidor:
   ```bash
   cd /d/connect-art
   npm run dev
   ```
3. Acesse `http://localhost:3000/admin/login` e faça login com a senha cadastrada.
4. Verifique que tentativas de acesso direto a `/admin/produtos`, `/admin/estampas`, `/admin/pedidos` sem sessão redirecionam para `/admin/login`.
5. O build de produção passa sem erros:
   ```bash
   npm run build
   ```

---

## Responsável

Revisão e implementação de segurança realizadas diretamente no código-fonte do projeto `connect-art` (versão v4), branch `main`, repositório `github.com/amtechfront/e-commerce-connect-art`.
