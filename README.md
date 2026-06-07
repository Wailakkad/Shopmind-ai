# ShopMind AI 🌟
> **"Find it by describing it"** — An AI-powered shopping assistant that uses dense vector RAG (Retrieval Augmented Generation) to help users locate ideal products through descriptive natural language context.

---

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## SECTION 1 — PROJECT OVERVIEW & SPECS
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ShopMind AI turns standard visual shopping into an elegant conversational journey. Traditional keyframe filtering or tag querying often results in blank results or endless page-scrolling. With ShopMind AI, a user can type:
> *"I need a warm jacket under $120 for my mom. She loves earth tones!"*

Our system embeds the query, queries Pinecone vector databases to match matched catalog coordinates, fetches details, and generates a tailored AI response displaying pricing tags, stars, sizes, and e-commerce shopping links instantly side-by-side.

### 🌟 Core Product Features
- **Semantic RAG Search**: Dense, cosine-similarity search maps intents over basic syntax keywords.
- **Visual Product results**: Product recommendations display under conversations in side-scrolling sliders.
- **Interactive Multi-Turn Chats**: Continue asking questions about stock levels, fits, or similar colors in the same thread.
- **Dual-Mode Sandbox Engine**: Runs out-of-the-box using local memory caches. Once credentials populate `.env`, it automatically links to live databases.
- **Account Panel Controls**: Easily update user display profile names, avatars, track credentials, or simulate payments to unlock unlimited queries.

---

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## SECTION 2 — DETAILED WORKSPACE DIRECTORY INDEX
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

```bash
/
├── .env.example               # Guide structure mapping local/cloud secrets
├── metadata.json              # Platform configuration name, descriptor & permissions
├── package.json               # Root Vite/Node full-stack task configs
├── server.ts                  # Dual-Mode Full-Stack main entry point (Express/Vite)
│
├── src/                       # Frontend SPA Workspace
│   ├── App.tsx                # Lightweight Client state-based routing
│   ├── index.css              # Custom Tailwind v4 stylesheet & Liquid Orb keyframes
│   ├── main.tsx               # Client standard mount entry point
│   ├── types.ts               # Shared models (User, Product, Message, ChatSession)
│   │
│   ├── store/                 # State managers (Zustand)
│   │   ├── authStore.ts       # Auth status, loggers & credentials checks
│   │   ├── chatStore.ts       # Threads, isTyping indicators, message dispatchers
│   │   └── uiStore.ts         # Sidebar togglers & responsive mobile configurations
│   │
│   ├── lib/                   # Integrations & static files
│   │   ├── api.ts             # Axios interceptor gateway with mock-fallbacks
│   │   └── mockData.ts        # 21 products, 6 sessions, and active mock chat matrices
│   │
│   └── components/            # UI components
│       ├── ui/                # Base layout atoms (Button, Input, Card, Badge, Avatar, Spinner)
│       ├── layout/            # Section components (Navbar, Topbar, Footer)
│       ├── shared/            # Key visuals (GoldenOrb, LoadingSkeleton, TypingIndicator)
│       └── pages/             # Fully functional visual views:
│           ├── LandingPage.tsx    # Pulsing 3D Hero segments & suggesting chips
│           ├── LoginPage.tsx      # Credentials forms & auto credentials hints
│           ├── RegisterPage.tsx   # Signups with live password strength meters
│           ├── ChatDashboard.tsx  # Workspace conversations and empty states
│           ├── ProductDetail.tsx  # Split grid color/size parameters visual selectors
│           └── SettingsPage.tsx   # Profile edits & Stripe Billing Drawer simulator
│
├── shopmind-frontend/         # Standalone Client Export Directory
│   └── package.json           # Template configuration manifest
└── shopmind-backend/          # Standalone Server Export Directory
    └── package.json           # Template configuration manifest
```

---

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## SECTION 3 — TECH STACK & REQUIREMENTS
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### 💻 Client Side
- **Framework**: React 19 / Vite
- **Styling**: Tailwind CSS v4 (incorporating `@theme` customized variables)
- **State Engine**: Zustand (separated stores for auth, chat, UI layouts)
- **Form Controls**: React Hook Form
- **Interactions**: Lucide React vectors

### 💾 Server Side
- **Application**: Node.js / Express.js
- **Compiler**: TypeScript / esbuild (Compiles into single self-contained CJS bundle)
- **Primary Database**: MongoDB / Mongoose (Atlas Cloud Clusters)
- **Vector database**: Pinecone Database
- **Embedding SDK**: OpenAI Ada-002
- **LLM Models API**: OpenRouter (`deepseek-chat` model integration)

---

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## SECTION 4 — API ROUTES SCHEMATICS
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

All endpoints default to prefix `/api/*` on port `3000`.

| Method | Endpoint | Description | Protected |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Inserts name, email, password; returns JWT token | No |
| **POST** | `/api/auth/login` | Validates passwords, returns user credentials | No |
| **GET** | `/api/auth/me` | Fetches active profile metadata | **Yes** |
| **POST** | `/api/chat`| Core RAG endpoint: embeds query, matches Pinecone, generates AI text, saves | **Yes** |
| **GET** | `/api/chat/sessions` | Fetches session logs sorted by date | **Yes** |
| **GET** | `/api/chat/sessions/:id`| Fetches message array mapping to session | **Yes** |
| **DELETE**| `/api/chat/sessions/:id`| Decoupled deletion process for threads | **Yes** |
| **GET** | `/api/products` | Fetches all 20 catalog records | No |
| **GET** | `/api/products/:id` | Fetches detail fields for single item | No |
| **GET** | `/api/users/profile` | Fetches active profile metadata | **Yes** |
| **PUT** | `/api/users/profile` | Saves changes for Display Name, Email, Plan | **Yes** |
| **DELETE**| `/api/users/account` | Self-deletion process | **Yes** |

---

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## SECTION 5 — LOCAL INSTALLATION & CALIBRATION GUIDE
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Follow these frictionless steps to install ShopMind AI locally:

### 1. Clone the workspace
Ensure you have `Node.js v18+` installed on your development machine.
```bash
git clone <repository-link-here>
cd shopmind-ai
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup configurations
Rename or copy the environment fields guide file:
```bash
cp .env.example .env
```
Fill in your corresponding cloud endpoints:
- **MONGODB_URI**: Paste your standard Altas connection string.
- **JWT_SECRET**: Use a secure random hash bytes string.
- **OPENAI_API_KEY**: Provide standard OpenAI tokens for Ada-002 vector embedding.
- **OPENROUTER_API_KEY**: Sign up at openrouter.ai and fetch model tokens.
- **PINECONE_API_KEY**: Get credentials from app.pinecone.io. Create an index with dimension `1536` and metric `cosine`.

### 4. Boot-up local development stack
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## SECTION 6 — PRODUCTION DEPLOYMENT & PRODUCTION SCRIPTS
## ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Our full-stack scripts compile the frontend and server cleanly using `esbuild` to support standalone server delivery inside Docker containers or Cloud Run hosts.

- **To Build**:
```bash
npm run build
```
This script runs `vite build` compiling static assets, then executes `esbuild` to bundle `/server.ts` into a unified, secure `/dist/server.cjs` file resolving all modules.

- **To Launch Production**:
```bash
npm run start
```
Runs the bundled production server: `node dist/server.cjs`. Port `3000` is exposed, serving assets and API gateways simultaneously on one single port!
