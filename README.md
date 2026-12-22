# Architect Finance — Modern Homebanking App

<p align="left">
  <a href="README.md"><strong>🇺🇸 English</strong></a> ·
  <a href="README.es.md">🇪🇸 Español</a>
</p>

<p align="left">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/React_Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white" alt="React Router 7" />
  <img src="https://img.shields.io/badge/Deploy-GitHub_Pages-222222?style=flat-square&logo=github&logoColor=white" alt="GitHub Pages" />
</p>

> **Live Demo:** [https://nahulamorte.github.io/Architect-Finance/](https://nahulamorte.github.io/Architect-Finance/)

**Architect Finance** is a modern Fintech Homebanking Single Page Application (SPA) built with **React 19 + TypeScript + Vite**. Designed with clean domain separation (`AuthContext` & `BankingContext`), persistent browser storage, and a custom CSS Design Token system supporting Light and Dark modes.

---

## Features

- **Authentication & Route Guards:**
  - `/login` and `/register` pages with controlled forms, field validation, and password visibility toggle.
  - `ProtectedRoute` and `PublicRoute` wrappers preventing unauthorized access to private views.
  - Persistent session and mock user registry stored in `localStorage`.
- **Interactive Dashboard (`/`):**
  - Live balance display formatted in ARS (`Intl.NumberFormat`) with persistent **privacy toggle** (hide/show balance).
  - **Dynamic Transfers & Deposits** via modals with real-time validation, balance recalculation, and automated transaction history updates.
  - Instant **Light / Dark Mode** powered by CSS custom properties (`[data-theme="dark"]`).
  - Card freeze/unfreeze micro-interaction with grayscale visual feedback.
- **Accounts Management (`/accounts`):**
  - Dedicated `AccountDetailCard` grid for International (USD / IBAN) and Savings (ARS / CBU) accounts.
  - Automatic 22-digit CBU/IBAN and alias generators (`src/utils/generator.ts`) persisted in `localStorage`.
  - Independent one-click clipboard copy with visual confirmation and smooth scroll to recent activity.
  - Filterable transaction history (`Todos`, `Transferencia`, `Depósitos`, `Tarjeta`).
- **Automated CI/CD:**
  - Automatic build and deployment to **GitHub Pages** on every push to `main` via GitHub Actions.

---

## Tech Stack

- **Core:** React 19, TypeScript, Vite 8
- **Routing:** React Router v7 (`HashRouter`, nested Layout Routes, `Outlet`)
- **State Management:** React Context API (`AuthContext`, `BankingContext`) + `localStorage` persistence
- **Styling & Icons:** Vanilla CSS with semantic Design Tokens (`Manrope`, `Inter`, `Space Mono`) & `lucide-react`
- **CI/CD:** GitHub Actions + GitHub Pages

---

## Project Architecture

```text
src/
├── assets/          # Brand assets and logos
├── components/      # Reusable UI components (BalanceCard, AccountDetailCard, Card, Modals, etc.)
├── context/         # Domain-separated global state (AuthContext, BankingContext)
├── layout/          # Persistent shells (MainLayout, AuthLayout, Sidebar, TopHeader)
├── pages/           # Route views (Dashboard, Account, Cards, Transfers, Login, Register)
├── routes/          # Route guards (ProtectedRoute, PublicRoute)
├── types/           # TypeScript domain interfaces (Transaction, User, StoredUser)
└── utils/           # Pure helpers (formatters.ts, generator.ts)
```

---

## Getting Started Locally

```bash
# 1. Clone the repository
git clone https://github.com/nahulamorte/Architect-Finance.git
cd Architect-Finance

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

To create a production build:

```bash
npm run build
```

---

## Roadmap

- [x] **Phase 1:** Core Dashboard Layout, Component Architecture & Design Tokens
- [x] **Phase 2:** Interactivity, Form Validation, Dark Mode & `localStorage` Persistence
- [x] **Phase 3 (In Progress):** Multi-page Routing, Mock Auth, Accounts View & GitHub Pages CI/CD
  - [ ] Complete `/cards` management view (card selection, CVV reveal, statement payment & limits)
  - [ ] User Profile modal (view details & edit banking alias)
  - [ ] Transfers & Payments dedicated views
- [ ] **Phase 4:** REST API Backend + JWT Authentication + SQL Database integration
