Phase 1: Project Foundation & Tooling
- Configure TypeScript, ESLint, Prettier, Husky + lint-staged
- Set up pnpm workspace if needed
- Create .env.example with required vars (validate with Zod)
- Set up Docker Compose for PostgreSQL (dev environment)
- Initialize Prisma with schema for core entities
- Define clean folder structure:
backend/src/
├── domain/                  # Pure business logic, zero dependencies
│   ├── entities/            # Merchant, Customer, Transaction, etc.
│   ├── value-objects/       # Money, Email, TransactionStatus, etc.
│   ├── events/              # Domain events (PaymentSucceeded, etc.)
│   ├── repositories/        # Interface contracts (ports)
│   └── errors/              # Domain-specific errors
├── application/             # Use cases (orchestration layer)
│   ├── use-cases/
│   │   ├── merchant/
│   │   ├── transaction/
│   │   ├── refund/
│   │   ├── dispute/
│   │   └── webhook/
│   ├── dtos/                # Input/Output data transfer objects
│   └── interfaces/          # Application ports (repository interfaces, gateway interfaces)
├── infrastructure/          # External world adapters
│   ├── database/            # Prisma client, repository implementations
│   ├── http/                # Fastify server, routes, controllers, middleware
│   ├── auth/                # JWT, API key validation
│   ├── payment-gateway/     # Payment processor adapters
│   ├── messaging/           # SQS/SNS event publishing
│   └── config/              # Environment, DI container
└── shared/                  # Cross-cutting concerns
    ├── validators/          # Zod schemas
    ├── middleware/           # Auth, rate-limiting, error-handler
    └── utils/               # 
 
Core schema highlights:
- Merchants (id, name, email, api_key, status, created_at)
- Customers (id, merchant_id, email, name, created_at)
- PaymentMethods (id, customer_id, type, tokenized_data, last4, brand)
- Transactions (id, merchant_id, customer_id, amount, currency, status, metadata)
- Refunds (id, transaction_id, amount, status, reason)
- Disputes (id, transaction_id, reason, status, evidence)
- Wallets (id, merchant_id, balance, currency)
- Payouts (id, merchant_id, wallet_id, amount, status)
- WebhookEndpoints (id, merchant_id, url, events)
- WebhookDeliveries (id, webhook_endpoint_id, event, status, attempts)
---
Phase 4: Application Use Cases
- Merchant: CreateMerchant, GetMerchant, ActivateMerchant, RotateApiKey
- Transaction: CreateTransaction, GetTransaction, ListTransactions
- Refund: CreateRefund, GetRefund, ListRefunds
- Dispute: OpenDispute, SubmitEvidence, ResolveDispute
- Wallet: GetBalance, ListPayouts
- Webhook: RegisterEndpoint, DeleteEndpoint, ListEndpoints
---