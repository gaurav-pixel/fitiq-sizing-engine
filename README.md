# FitIQ - AI-Powered Sizing Recommendation System

FitIQ is a modern full-stack application designed to reduce e-commerce apparel returns by using multi-dimensional sizing analytics and recommendations before purchase.

---

## 🏗️ Clean Architecture Overview

FitIQ is built around the **Controller-Service-Repository** pattern, which guarantees strict separation of concerns, decoupling our HTTP/routing layers from the core sizing business rules and data models.

```mermaid
graph TD
    Client[Web/Mobile Client] -->|HTTP Request| Controller[Controller Layer]
    Controller -->|Orchestration| Service[Service Layer / Sizing Rules]
    Service -->|Data Queries| Repository[Repository / Data Access]
    Repository -->|SQL Command| Database[(PostgreSQL)]
```

### Key Layers
- **Controllers (`controllers/`)**: Parse HTTP inputs, validate structures, and send formatted JSON responses back to the frontend.
- **Services (`services/`)**: The home of sizing calculations, AI metrics, and return optimizations. They are completely database-agnostic.
- **Repositories (`repositories/`)**: Manage the database persistence queries, mapping PostgreSQL tables into clean TypeScript entities.
- **Models (`models/`)**: Define the database entities and schemas.

---

## 📁 Repository Structure

```
fitiq/
├── backend/                       # Express Node.js App
│   ├── src/
│   │   ├── config/                # Environment config, DB pool setup
│   │   ├── controllers/           # API request handlers
│   │   ├── middlewares/           # Global errors, validator rules
│   │   ├── models/                # TypeScript DB Entity definitions
│   │   ├── repositories/          # PostgreSQL access queries
│   │   ├── routes/                # Endpoint routing structure
│   │   ├── services/              # AI and analytical logic orchestration
│   │   ├── app.ts                 # Express Setup
│   │   └── server.ts              # Startup entry point
│   ├── .env.example
│   ├── tsconfig.json
│   └── package.json
│
├── frontend/                      # React SPA (Vite + TS + Tailwind)
│   ├── src/
│   │   ├── components/            # Layouts & UI Mockups
│   │   │   ├── Dashboard/         # Sizing return stats dashboard
│   │   │   └── SizingWidget/      # SmartFit™ Widget demo
│   │   ├── services/              # API and mock fetch wrapper
│   │   ├── types/                 # Shared frontend TS types
│   │   ├── App.tsx                # Client interface entrypoint
│   │   ├── index.css              # Custom styling & animations
│   │   └── main.tsx
│   ├── .env.example
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── tsconfig.json
│   └── package.json
│
└── database/
    └── schema.sql                 # PostgreSQL DDL migrations
```

---

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL (v14+)

### 1. Database Setup
Create a PostgreSQL database and execute the DDL queries in the `database/schema.sql` file:
```bash
psql -U postgres -d fitiq -f database/schema.sql
```

### 2. Backend Setup
1. Open the backend directory:
   ```bash
   cd backend
   ```
2. Create your `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the API in hot-reload development mode:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Open the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Create your `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   *Note: In development, requests to `/api/*` are automatically proxied to the backend at `http://localhost:5000`.*
"# fitiq-sizing-engine-for-amazon" 
