# FitIQ — Sizing Intelligence Engine for Amazon

FitIQ is a modern full-stack application designed to reduce e-commerce apparel returns by using multi-dimensional sizing analytics and recommendations before purchase.

> **Powered by Amazon Bedrock for AI-generated customer insights and recommendation explanations.**

---

## 🏗️ Clean Architecture Overview

FitIQ is built around the **Controller-Service-Repository** pattern. The core sizing calculation engine remains **100% deterministic and explainable (measurement-based)** as the source of truth, while **Amazon Bedrock** is layered on top strictly for human-friendly explanation generation and insight summarization.

```mermaid
graph TD
    Client[Web/Mobile Client] -->|1. Request Sizing| Controller[Recommend Controller]
    Controller -->|2. Sizing Math| SizingService[Sizing Engine service]
    SizingService -->|3. Size Mapped| Enrichment[Backend Enrichment Layer]
    Enrichment -->|4. Request Explanations| Bedrock[Amazon Bedrock SDK]
    Bedrock -->|5. Summaries/Explanations| Enrichment
    Enrichment -->|6. Enriched Payload| Controller
    Controller -->|7. JSON Response| Client
```

### Key Architectural Flows
1. **Frontend Request**: The React client requests a sizing recommendation via `POST /api/v1/recommend`.
2. **Sizing Engine**: Calculates the optimal size deterministically based on foot length, width adjustments, and historical reference size charts.
3. **Backend Enrichment**: Orchestrates data collation (retrieving review complaints and return exchange statistics).
4. **Bedrock AI Summarization**: Sends prompt requests to Bedrock to generate customer-friendly explanations, review intelligence summaries, and return intelligence summaries.
5. **Unified Response**: Returns the fully enriched recommendation object back to the client in a single round-trip, keeping the frontend 100% render-only.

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
│   │   ├── services/              # Sizing and Amazon Bedrock integration
│   │   ├── app.ts                 # Express Setup
│   │   └── server.ts              # Startup entry point
│   ├── .env.example
│   ├── tsconfig.json
│   └── package.json
│
├── frontend/                      # React SPA (Vite + TS + Tailwind)
│   ├── src/
│   │   ├── components/            # Layouts & UI Mockups
│   │   │   ├── AmazonLocale/      # Certified Second-Life circular marketplace
│   │   │   ├── FitIQWidget/       # SmartFit™ Widget demo & Rufus drawer
│   │   │   └── SearchResults/     # EcoMode search view, cards & autocomplete mock lists
│   │   ├── services/              # API and mock fallback wrapper
│   │   ├── types/                 # Shared frontend TS types
│   │   ├── App.tsx                # Client interface entrypoint
│   │   ├── index.css              # Custom styling & animations
│   │   └── main.tsx
│   ├── .env.example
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
- AWS Account with Bedrock Access

### 1. Backend Setup

1. Open the backend directory:
   ```bash
   cd backend
   ```
2. Create your `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
3. Add your AWS and Bedrock environment configurations:
   ```env
   # AWS Bedrock Access
   AWS_REGION=us-east-1
   AWS_ACCESS_KEY_ID=YOUR_AWS_ACCESS_KEY_ID
   AWS_SECRET_ACCESS_KEY=YOUR_AWS_SECRET_ACCESS_KEY
   BEDROCK_MODEL_ID=anthropic.claude-3-haiku-20240307-v1:0
   ```
   *Note: If credentials are left blank or configured as placeholders, the system automatically runs in a simulated local fallback mode to prevent errors.*

4. Install dependencies:
   ```bash
   npm install
   ```
5. Run the API in hot-reload development mode:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup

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

---

## 🔌 API Endpoints

### 1. POST `/api/v1/recommend`
Generates a size recommendation and calls Bedrock to enrich it with insights and explanations.
- **Body Input**:
  ```json
  {
    "currentBrand": "Nike",
    "currentSize": "UK 9",
    "productBrand": "Adidas",
    "category": "Shoes",
    "productName": "Adidas Ultraboost Light Running Shoes",
    "footLength": 27.0,
    "footWidth": "wide"
  }
  ```

### 2. POST `/api/explain-recommendation`
Generates a standalone, Bedrock-powered explanation, technical rationale, and customer summary.
- **Body Input**:
  ```json
  {
    "category": "Shoes",
    "productName": "Adidas Ultraboost Light Running Shoes",
    "brand": "Adidas",
    "recommendedSize": "UK 10",
    "confidence": 0.94,
    "userMeasurements": {
      "referenceBrand": "Nike",
      "referenceSize": "UK 9",
      "footLength": 27.0
    },
    "reviewInsights": ["Runs narrow near toe box", "Needed half size larger"],
    "returnInsights": "67% of buyers moved from UK 9 to UK 10"
  }
  ```

---

## 🌱 EcoMode & Amazon Locale Marketplace

FitIQ is integrated with **Amazon Locale**, a certified second-life circular marketplace designed to reward return prevention and drive sustainable browsing.

### Key Features
*   **EcoMode Search Toggle**: Enabling EcoMode prioritizes local second-life listings (refurbished/repackaged items) in search results, promoting local circular transactions.
*   **Tactile UI Indicators**: Local listings display in green elevated frames showing condition grades (e.g. `A+`, `A`, `B`), distances (in km), and savings compared to buying a brand-new item.
*   **Deep-Linked Auto-Routing & Auto-Scroll**: Clicking "View on Amazon Locale" or the second-life pill from a search result automatically transitions views, resets category/grade filter states, scrolls smoothly to the target item on the marketplace grid, auto-opens the Product Health Card Modal (featuring FitIQ Verification SHA-256 integrity checks), and pulses the targeted card with a highlight ring.
*   **Autocomplete Suggestions**: The search bar contains query suggestions (mapping keywords to autocomplete options) with absolute overlay display handling.
