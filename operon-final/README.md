# OPERON — Factory Intelligence for Bangladesh's Garment Industry

OPERON is a React + Vite frontend prototype for garment-factory operations teams. It brings six operational views into one workspace: production, production forecasting, machine intelligence, quality, inventory, and an operations copilot.

> **Prototype notice:** The dashboard ships with illustrative sample data. It is not connected to a factory ERP/MES, machine sensors, quality database, supplier system, or a trained forecasting model. Do not use its sample readings to make real production or safety decisions.

## Product modules

1. **Production Intelligence** — output, daily target, achievement, efficiency, work in progress (WIP), line efficiency, and shift summaries.
2. **AI Production Forecasting** — interactive scenario planner. Change current output, production pace, remaining hours, and target to recalculate projected output, achievement, and shortfall. This version uses transparent arithmetic, not a trained ML model.
3. **Machine Intelligence** — machine status cards, sample temperature readings, downtime/maintenance log, refresh interaction, and resolve/inspect actions.
4. **Quality Intelligence** — sample defect categories, defect-rate KPIs, suspected-pattern watchlist, and searchable defect records. Suspected issues are prompts for human review, not automated defect verdicts.
5. **Smart Inventory** — material stock, reorder levels, daily use, estimated coverage, search, low-stock status, and a receive-stock action. Stock changes persist in the current browser.
6. **OPERON AI Copilot** — chat-style factory-data Q&A with suggested prompts for production, forecast, machines, quality, and inventory. The current responses are rule-based demo answers, not a connected LLM.

## Workspace features

- Demo sign-up/sign-in flow and local profile editing
- Workspace/company profile and sign-out
- Starter, Professional, and Enterprise plan selector (display/demo only; no billing)
- Dark/light theme switch
- Compact dashboard preference
- Per-category notification preference toggles
- Responsive layout for desktop, tablet, and mobile
- Browser-local persistence for account profile, theme, preferences, and inventory demo changes

## Run locally

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

Create a production build:

```bash
npm run build
npm run preview
```

The production-ready static site is generated in `dist/`.

## Deploy to Vercel

1. Push this repository to a **public GitHub repository**.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the OPERON GitHub repository.
4. Keep the framework preset as **Vite** (or Other).
5. Set **Build Command** to `npm run build` and **Output Directory** to `dist`.
6. Select **Deploy**. Vercel will provide a public URL that you can submit as the clickable frontend prototype.

No environment variables are required for this frontend demo.

## Publish to GitHub

```bash
git init
git add .
git commit -m "Build OPERON factory intelligence prototype"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/operon-factory-intelligence.git
git push -u origin main
```

Before submitting, replace `YOUR-USERNAME` with your GitHub username and verify the repository is public. This project includes an MIT license in `LICENSE`.

## AI tools and API disclosure

- **AI-assisted development:** OpenAI ChatGPT was used to assist with planning, code generation, and documentation.
- **Runtime AI APIs:** None are called by this frontend.
- **OPERON Copilot:** Uses local, rule-based sample responses. It does not send factory data to OpenAI or another AI provider.
- **Forecasting:** Uses a transparent user-adjustable scenario calculation. It is not a trained predictive model.
- **External services:** No backend, database, authentication provider, analytics service, or payment gateway is configured.

## Important production-readiness work

Before using OPERON with a real factory or real customer accounts, add:
- A secure backend and database (for example, PostgreSQL)
- Server-side authentication, password hashing, session management, role-based access, and tenant isolation
- Validated integrations with factory ERP/MES, production records, machine IoT gateways, quality inspections, and inventory systems
- A trained and evaluated forecasting model using historical factory data, with uncertainty ranges and monitoring
- A secured LLM service for Copilot, with authorization, audit logs, prompt-injection defenses, and controls preventing cross-factory data access
- Real alert delivery, subscription billing, backups, privacy/security review, and operational monitoring

## Suggested evaluation demo

1. Create a demo workspace from the sign-up screen.
2. Show the overview and shift/line performance.
3. Change the forecast scenario inputs and show the projection update.
4. Resolve a sample machine alert.
5. Search defect records in Quality Intelligence.
6. Receive material stock in Smart Inventory and show the stock/coverage change.
7. Ask the Copilot one of the suggested questions.
8. Switch dark/light mode, open Profile, and show subscription plan selection in Settings.

All names, metrics, machine readings, defect counts, and material quantities shown by default are fictional sample data for demonstration.
