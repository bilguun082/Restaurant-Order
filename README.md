# TavolaPOS - Full-Stack Restaurant Ordering System

A production-grade, full-stack **Restaurant Ordering & Point of Sale (POS) System** built with **Next.js (App Router)**, **Tailwind CSS**, **Express.js**, **GraphQL (Apollo Server)**, **Prisma ORM**, and **MongoDB**.

---

## 🏛️ Component Architecture Overview

The frontend strictly adopts the **Container vs. Presentational pattern**, decoupling stateful business logic from UI rendering through custom React hooks (`useTables`, `useMenu`, `useOrders`, `useBackendHealth`). Low-level reusable UI primitives (`Button`, `Input`, `Select`, `Modal`, `Badge`, `MetricCard`) live under `components/common/`, while domain-specific widgets (`TableCard`, `FoodTable`, `OrderCreationModal`, `OrderSummaryDrawer`) reside in `components/features/` with strict TypeScript prop interfaces. All business calculations and formatters are centralized in pure utility modules (`src/utils/`) to keep view templates clean, testable, and maintainable.

---

## 📂 Project Directory Structure

```
NYE-Project/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma            # Relational MongoDB schema (Category, Food, Table, Order, etc.)
│   │   └── seed.ts                  # Realistic restaurant seed dataset
│   ├── src/
│   │   ├── config/                  # Prisma client instance & DB configuration
│   │   ├── graphql/                 # Apollo Server schema (typeDefs) and nested resolvers
│   │   ├── routes/                  # Express REST routes (/api/foods, /api/orders, /api/tables, etc.)
│   │   ├── services/                # Backend business logic & transactional calculations
│   │   ├── dev-embedded.ts          # Zero-config in-memory MongoDB replica set runner
│   │   ├── server.ts                # Express server mounting REST & GraphQL endpoints
│   │   └── verify-e2e.ts            # Automated end-to-end test suite
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── app/                     # Next.js App Router container pages
│   │   │   ├── layout.tsx           # Root layout with top navigation
│   │   │   ├── page.tsx             # Table Dashboard Container
│   │   │   ├── menu/page.tsx        # Menu Management Container
│   │   │   ├── orders/page.tsx      # Order History & Receipts Container
│   │   │   └── api-explorer/page.tsx# REST & GraphQL Live Tester Container
│   │   ├── components/
│   │   │   ├── common/              # Low-level reusable UI primitives
│   │   │   │   ├── Badge.tsx        # Status badge with semantic color variants
│   │   │   │   ├── Button.tsx       # Button with variants, sizes, and isLoading state
│   │   │   │   ├── Input.tsx        # Text/number input with labels and error messages
│   │   │   │   ├── MetricCard.tsx   # KPI metric card for dashboard statistics
│   │   │   │   ├── Modal.tsx        # Accessible dialog wrapper with backdrop
│   │   │   │   └── Select.tsx       # Styled dropdown select component
│   │   │   └── features/            # Domain-specific presentational components
│   │   │       ├── navigation/      # App navigation bar with live health ping
│   │   │       ├── tables/          # TableCard & TableGrid components
│   │   │       ├── menu/            # FoodTable, FoodFilterBar, FoodFormModal
│   │   │       └── orders/          # OrderCreationModal, OrderSummaryDrawer, OrderHistoryTable, OrderReceiptModal
│   │   ├── hooks/                   # Custom hooks isolating business logic & state
│   │   │   ├── useBackendHealth.ts  # Decoupled periodic health check polling
│   │   │   ├── useTables.ts         # Table state, active orders, and status transitions
│   │   │   ├── useMenu.ts           # Food catalog, categories, search, and CRUD
│   │   │   └── useOrders.ts         # Order history, status filtering, and bill settlement
│   │   ├── services/                # API client services (REST & GraphQL)
│   │   │   ├── api.ts               # REST fetch wrapper
│   │   │   └── graphql.ts           # Apollo GraphQL queries & fetcher
│   │   ├── types/                   # TypeScript interfaces matching Prisma models
│   │   │   └── index.ts
│   │   └── utils/                   # Pure helper functions and formatters
│   │       ├── calculations.ts      # Order totals and item count math
│   │       └── formatters.ts        # Currency and localized date formatters
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── .env.example
├── docker-compose.yml               # Optional Docker Compose MongoDB replica set
├── package.json                     # Root orchestrator scripts
└── README.md
```

---

## ⚡ Quick Start & Running Locally

### 1. Prerequisites
- **Node.js**: v18.0 or higher
- **npm**: v9.0 or higher

### 2. Installation
Install dependencies for both backend and frontend from the root:
```bash
npm run install:all
```
*(or run `npm install` inside `/backend` and `/frontend` independently)*

### 3. Environment Variables
Both services come with `.env.example` templates:

- **Backend** (`backend/.env`):
  ```env
  PORT=4000
  DATABASE_URL="mongodb://localhost:27017/restaurant_db?replicaSet=rs0&directConnection=true"
  FRONTEND_URL="http://localhost:3000"
  ```
  *(For MongoDB Atlas, paste your cluster URI into `DATABASE_URL`)*

- **Frontend** (`frontend/.env.local`):
  ```env
  NEXT_PUBLIC_API_URL=http://localhost:4000
  NEXT_PUBLIC_GRAPHQL_URL=http://localhost:4000/graphql
  ```

### 4. Start the Backend (Zero-Config Embedded MongoDB)
No external MongoDB or Docker container is required! Start the backend with an automated in-memory MongoDB replica set and initial seed data:
```bash
cd backend
npm run dev:embedded
```
- **REST API**: [http://localhost:4000](http://localhost:4000)
- **GraphQL Endpoint**: [http://localhost:4000/graphql](http://localhost:4000/graphql)

### 5. Start the Next.js Frontend
In a separate terminal:
```bash
cd frontend
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Automated Testing & Verification

Run the end-to-end test suite verifying database transactions, status transitions, and GraphQL queries:
```bash
cd backend
npx tsx src/verify-e2e.ts
```

All 10 test scenarios pass:
1. `GET /api/health`: Database connection verified.
2. `GET /api/categories`: Category taxonomy loaded.
3. `POST /api/foods`: Food item created with snapshot pricing.
4. `PATCH /api/foods/:id`: Food price modification.
5. Table initial status: verified as `available`.
6. `POST /api/orders`: Order created, table marked `occupied`.
7. `PUT /api/orders/:id`: Item quantities updated, live total recalculated.
8. `POST /api/orders/:id/close`: Bill settled, order marked `completed`, table freed to `available`.
9. `DELETE /api/foods/:id`: Automatic soft-deletion (`isAvailable = false`) for items with order history.
10. `POST /graphql`: GraphQL queries executed successfully against Apollo Server.

---

## 📜 Coding Conventions & Clean Code Highlights

1. **Self-Documenting Naming**:
   - Components: PascalCase nouns (`TableCard.tsx`, `FoodFormModal.tsx`).
   - Booleans: Verb-prefixed (`isLoading`, `isAvailable`, `isSubmitting`).
   - Handlers: Action-prefixed (`handleSelectTable`, `handleToggleAvailability`, `handleSettleBill`).
2. **Explicit Props Typing**: Every component exports a strictly typed TypeScript interface (e.g. `TableCardProps`, `ButtonProps`).
3. **Organized Styling**: 100% Tailwind CSS classes with semantic color tokens. Zero messy inline `style={{ ... }}` objects.
4. **Architectural "Why" Comments**: Explaining non-obvious choices such as snapshot pricing on order items, automatic table status transitions upon settlement, and soft-deletion guarantees.
