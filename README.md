# 🛍️ Connect-art

Loja de camisetas psicodélicas sob encomenda, com visual neon sci-fi alienígena. Construída com **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS 4** e **Mercado Pago** (Checkout Pro).

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Mercado Pago](https://img.shields.io/badge/Mercado%20Pago-Checkout%20Pro-00A1E4?style=for-the-badge)](https://www.mercadopago.com.br/)
[![SQLite / libSQL](https://img.shields.io/badge/DB-libSQL%20%2F%20SQLite-3E3E3E?style=for-the-badge)](https://libsql.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

---

## 📸 Preview

<table>
  <tr>
    <td><b>Home</b></td>
    <td><b>Personalizador</b></td>
  </tr>
  <tr>
    <td>Loja com catálogo de camisetas</td>
    <td>Monte sua peça: tamanho, cor, estampa e posição</td>
  </tr>
  <tr>
    <td><b>Carrinho</b></td>
    <td><b>Checkout</b></td>
  </tr>
  <tr>
    <td>Sacola com resumo e total</td>
    <td>Pagamento seguro via Mercado Pago (Pix ou cartão)</td>
  </tr>
</table>

> Adicione prints reais em `public/screenshots/` e atualize os links acima.

---

## 🚀 Funcionalidades

| Área | Recursos |
|------|----------|
| 🛒 **Carrinho** | Adicionar/remover itens, ajustar quantidade, persistência no `localStorage`, total automático |
| 🎨 **Personalizador** | Escolha tamanho, cor da camiseta, estampa, posição (frente/costas) com prévia SVG em tempo real |
| 💳 **Pagamento** | Integração com Mercado Pago (Pix/cartão), preços validados no servidor, webhook com assinatura HMAC |
| 📱 **WhatsApp** | Pedido pelo WhatsApp com mensagem automática contendo resumo e total |
| 👨‍💼 **Painel Admin** | Login com `scrypt`, gestão de pedidos, produtos, estoque e estampas |
| 🛡️ **Segurança** | Rate limiting, ban de IP, honeypots, CSP, cookies `HttpOnly`/`Secure`/`SameSite`, logs de incidentes |
| 📦 **Banco** | SQLite local (desenvolvimento) / Turso (produção) via libSQL, transações ACID |

---

## 🛠️ Como rodar localmente

```bash
# 1. Clone o repositório
git clone https://github.com/amtechfront/e-commerce-connect-art.git
cd e-commerce-connect-art

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.local.example .env.local
# Edite o .env.local com suas chaves (veja abaixo)

# 4. Rode em desenvolvimento
npm run dev

# 5. Acesse
# http://localhost:3000
# http://localhost:3000/admin/login
```

### 🔐 Variáveis de ambiente (`.env.local`)

```env
# Obrigatório — hash da senha admin (scrypt)
ADMIN_PASSWORD_HASH=scrypt:...
# Obrigatório — segredo de sessão (32+ caracteres aleatórios)
ADMIN_SESSION_SECRET=sua_chave_aleatoria_aqui
# Obrigatório para webhook do Mercado Pago
MERCADOPAGO_WEBHOOK_SECRET=seu_webhook_secret
# Token de acesso do Mercado Pago
MERCADOPAGO_ACCESS_TOKEN=seu_access_token
# URL pública da loja (para back_urls e notificação do MP)
NEXT_PUBLIC_BASE_URL=http://localhost:3000
# Banco (opcional — produção usa Turso)
DATABASE_URL=libsql://seu-banco.turso.io
DATABASE_AUTH_TOKEN=seu_token
# WhatsApp (opcional — formato internacional, sem +)
NEXT_PUBLIC_WHATSAPP_PHONE=5511999999999
```

> Gere o `ADMIN_PASSWORD_HASH` com:
> ```bash
> node -e "const {scryptSync, randomBytes} = require('node:crypto'); const salt = randomBytes(16); const key = scryptSync('SUA_SENHA', salt, 64); console.log('scrypt:' + salt.toString('hex') + ':' + key.toString('hex'));"
> ```

---

## 🧪 Testes

O projeto usa **Vitest** para testes unitários de segurança e lógica de negócio.

```bash
# Rodar todos os testes
npm run test

# Rodar em modo watch
npm run test:watch
```

Testes cobrem:
- `auth.passwordMatches` — comparação de senha com scrypt + timing safe
- `orders.statusFromPayment` — tradução de status do Mercado Pago
- `orders.orderMessage` — geração da mensagem do pedido
- `rateLimit` — limitação de requisições por IP
- `security-log.sanitize` — prevenção de log injection
- `mpSignatureIsValid` — validação da assinatura HMAC do webhook

---

## 🚀 CI/CD (GitHub Actions)

O pipeline roda em todo `push` na `main` e em todo PR:

| Job | O que faz |
|-----|-----------|
| `lint-and-types` | ESLint + TypeScript `tsc --noEmit` |
| `test` | Vitest (20 testes unitários) |
| `build` | Next.js produção + upload de artefatos |
| `security` | `npm audit` (nível moderado) |
| `deploy` | Deploy automático na Vercel (somente `main`) |

### Secrets necessárias no GitHub

Vá em **Settings → Secrets and variables → Actions** e adicione:

| Secret | Descrição |
|--------|-----------|
| `VERCEL_TOKEN` | Token da Vercel para deploy |
| `VERCEL_ORG_ID` | ID da organização na Vercel |
| `VERCEL_PROJECT_ID` | ID do projeto na Vercel |

A action usada é a oficial [`vercel/action@v20`](https://github.com/vercel/action).

Se as secrets não estiverem definidas, o pipeline roda tudo (lint, testes, build, segurança) mas **não faz o deploy**.

---

## 🏗️ Estrutura do projeto

```
connect-art/
├── src/
│   ├── app/                 # App Router (Next.js)
│   │   ├── api/             # Rotas de API (checkout, webhook, whatsapp, honeypot)
│   │   ├── admin/           # Painel administrativo (rotas, actions, honeypots)
│   │   ├── carrinho/        # Página da sacola
│   │   ├── checkout/        # Página de pagamento
│   │   ├── confirmacao/     # Página de confirmação
│   │   ├── produto/[slug]/  # Detalhe do produto
│   │   └── personalizar/[slug]/ # Personalizador de camiseta
│   ├── components/          # Componentes React (CartProvider, Personalizador, etc.)
│   ├── lib/                 # Utilitários (auth, db, orders, mercadopago, security-log, etc.)
│   ├── data/                # Dados estáticos (customize, seed)
│   └── types/               # Tipos TypeScript
├── public/                  # Assets estáticos
├── data/                    # Banco SQLite local (desenvolvimento)
├── .github/                 # Workflows CI, templates de issue/PR, CODEOWNERS
├── next.config.ts           # Configuração Next.js + cabeçalhos de segurança
├── vitest.config.ts         # Configuração de testes
└── package.json
```

---

## 🛡️ Segurança

O projeto segue uma abordagem de defesa em profundidade:

- **Autenticação admin:** `scrypt` com salt aleatório, comparação `timingSafeEqual`, cookie `__Host-admin_session` (`HttpOnly`, `Secure`, `SameSite=Strict`)
- **Rate limiting:** 10 req/min por IP, ban de 5 min após 15 falhas, IP real via cabeçalhos de proxy confiáveis
- **Webhook Mercado Pago:** assinatura HMAC obrigatória, validação contra a API do MP, idempotência por `payment_id`
- **CSP:** `script-src 'self'` sem `unsafe-inline`/`unsafe-eval`
- **Logs:** sanitização de dados do cliente para prevenir log injection
- **Banco:** queries parametrizadas (sem SQL injection), transações ACID para estoque e pedidos

Veja o detalhamento em [`SECURITY.md`](SECURITY.md).

---

## 🗺️ Roadmap

- [ ] Paginação no painel de pedidos
- [ ] Filtros de busca por produto/status
- [ ] Cupons de desconto
- [ ] E-mail de confirmação de pedido
- [ ] Dockerfile + docker-compose
- [ ] GitHub Actions CI/CD completo (build + testes + deploy)
- [ ] PWA (Progressive Web App)

---

## 🤝 Contribuindo

1. Faça um fork do repositório
2. Crie uma branch: `git checkout -b feature/minha-feature`
3. Commit suas mudanças: `git commit -m "feat: descrição da feature"`
4. Push: `git push origin feature/minha-feature`
5. Abra um Pull Request

Veja o [`CONTRIBUTING.md`](CONTRIBUTING.md) e os templates em `.github/ISSUE_TEMPLATE/`.

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [`LICENSE`](LICENSE) para mais detalhes.

---

## 👨‍💻 Autor

**Anderson** — [amtechfront](https://github.com/amtechfront)

---

Feito com ⚡ e ☕ por Anderson.
