# TavolaPOS - Full-Stack Restaurant Ordering System

A production-grade, full-stack **Restaurant Ordering & Point of Sale (POS) System** built with **Next.js (App Router)**, **Tailwind CSS**, **Express.js**, **GraphQL (Apollo Server)**, **Prisma ORM**, and **MongoDB**.

The interface ships in **five languages** (English, Russian, Mongolian, Hungarian, Uzbek) and **five selectable color palettes**, both switchable at runtime from the navbar.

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
│   │   │   ├── layout.tsx           # Root layout: LanguageProvider + top navigation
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
│   │   │       ├── navigation/      # Navbar, LanguageSwitcher & ThemeSwitcher
│   │   │       ├── tables/          # TableCard & TableGrid components
│   │   │       ├── menu/            # FoodTable, FoodFormModal, MenuEditorialGrid, MenuHeaderTabs
│   │   │       └── orders/          # OrderCreationModal, OrderSummaryDrawer, OrderHistoryTable, OrderReceiptModal
│   │   ├── contexts/                # React contexts shared across the app
│   │   │   └── LanguageContext.tsx  # Active locale, dictionary & persistence
│   │   ├── hooks/                   # Custom hooks isolating business logic & state
│   │   │   ├── useBackendHealth.ts  # Decoupled periodic health check polling
│   │   │   ├── useLanguage.ts       # Locale, translation dictionary & setter
│   │   │   ├── useTheme.ts          # Active palette & <html data-theme> sync
│   │   │   ├── useTables.ts         # Table state, active orders, and status transitions
│   │   │   ├── useMenu.ts           # Food catalog, categories, search, and CRUD
│   │   │   └── useOrders.ts         # Order history, status filtering, and bill settlement
│   │   ├── locales/
│   │   │   └── translations.ts      # TranslationDictionary + en/ru/mn/hu/uz dictionaries
│   │   ├── services/                # API client services (REST & GraphQL)
│   │   │   ├── api.ts               # REST fetch wrapper
│   │   │   └── graphql.ts           # Apollo GraphQL queries & fetcher
│   │   ├── types/                   # TypeScript interfaces matching Prisma models
│   │   │   ├── i18n.ts              # Locale union & LANGUAGES metadata
│   │   │   ├── index.ts
│   │   │   └── theme.ts             # ThemeId union & THEME_PALETTES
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

## 🌐 Languages & Internationalization

The UI is translated end to end into five languages and can be changed at runtime from the globe button in the navbar.

| Code | Language | Native name |
| ---- | -------- | ----------- |
| `en` | English | English |
| `ru` | Russian | Русский |
| `mn` | Mongolian | Монгол |
| `hu` | Hungarian | Magyar |
| `uz` | Uzbek | Oʻzbekcha |

**How it works**
- `types/i18n.ts` declares the `Locale` union and the `LANGUAGES` metadata (code, English name, native name, short code).
- `locales/translations.ts` defines the typed `TranslationDictionary` and one complete dictionary per locale in `TRANSLATIONS`. A missing key in any language is a type error, so translations cannot silently fall back.
- `contexts/LanguageContext.tsx` provides the active dictionary as `t`, persists the selection in `localStorage` under `tavolapos-locale`, and keeps `<html lang="…">` in sync for assistive technology.
- `hooks/useLanguage.ts` exposes `{ locale, currentLanguage, languages, t, setLocale }` to any client component.

**Adding a language**
1. Add the code to `Locale` and an entry to `LANGUAGES` in `frontend/src/types/i18n.ts`.
2. Copy an existing dictionary in `frontend/src/locales/translations.ts`, translate every key, and register it in `TRANSLATIONS`.
3. The navbar switcher lists it automatically — no other file needs to change.

**Translating a component**: call `const { t } = useLanguage();` and read copy from the dictionary (for example `{t.orders.viewBill}`) instead of writing literal English text.

---

## 🎨 Color Palettes

Five palettes are switchable from the palette button in the navbar and remembered per browser.

| Id | Name | Mood |
| -- | ---- | ---- |
| `warm-bistro` | Warm Bistro | Crisp alabaster & saffron amber (default) |
| `mediterranean-olive` | Mediterranean Olive | Warm linen & Tuscan olive green |
| `crimson-steakhouse` | Crimson Steakhouse | Soft ivory & rich burgundy |
| `coastal-teal` | Coastal Teal | Cool sea-mist & deep ocean teal |
| `midnight-lounge` | Midnight Lounge | Dark obsidian & luminous gold |

Palettes are declared in `frontend/src/types/theme.ts`; `hooks/useTheme.ts` applies the selection as `<html data-theme="…">` and stores it under `tavolapos-theme`. Components style with semantic Tailwind tokens (`bg-app`, `bg-surface`, `text-ink`, `text-ink-muted`, `border-subtle`, `brand-*`) rather than fixed colors, so a new palette only needs another CSS variable block in `app/globals.css`.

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
5. **Single Source of User-Facing Copy**: Visible text is read from the translation dictionary via `useLanguage()` rather than hardcoded in components, so every screen works in all five languages.
