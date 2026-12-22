# Architect Finance — Homebanking Moderno

<p align="left">
  <a href="README.md">🇺🇸 English</a> ·
  <a href="README.es.md"><strong>🇪🇸 Español</strong></a>
</p>

<p align="left">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/React_Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white" alt="React Router 7" />
  <img src="https://img.shields.io/badge/Deploy-GitHub_Pages-222222?style=flat-square&logo=github&logoColor=white" alt="GitHub Pages" />
</p>

> **Demo en Vivo:** [https://nahulamorte.github.io/Architect-Finance/](https://nahulamorte.github.io/Architect-Finance/)

**Architect Finance** es una aplicación web de Homebanking (SPA) moderna desarrollada con **React 19 + TypeScript + Vite**. Está construida con separación de responsabilidades por dominio (`AuthContext` y `BankingContext`), persistencia en navegador y un sistema propio de Design Tokens en CSS con soporte completo para Modo Claro y Modo Oscuro.

---

## Funcionalidades Principales

- **Autenticación y Rutas Protegidas:**
  - Pantallas `/login` y `/register` con formularios controlados, validaciones y botón para mostrar/ocultar contraseña.
  - Guardias `ProtectedRoute` y `PublicRoute` para proteger las vistas privadas del banco.
  - Persistencia de sesión y registro simulado de usuarios en `localStorage`.
- **Dashboard Interactivo (`/`):**
  - Visualización del saldo en vivo formateado en ARS (`Intl.NumberFormat`) con **modo privacidad** persistente (ocultar/mostrar saldo).
  - **Transferencias y Depósitos dinámicos** mediante modales con validación de saldo, cálculo automático e inserción instantánea en el historial.
  - **Modo Claro / Oscuro instantáneo** mediante variables CSS (`[data-theme="dark"]`).
  - Congelamiento/pausa de tarjetas con transición visual en escala de grises.
- **Gestión de Cuentas (`/accounts`):**
  - Tarjetas detalladas (`AccountDetailCard`) para Cuenta Corriente Internacional (USD / IBAN) y Caja de Ahorro Rendimiento (ARS / CBU).
  - Generadores automáticos de CBU/IBAN de 22 dígitos y Alias (`src/utils/generator.ts`) persistidos en `localStorage`.
  - Copiado independiente al portapapeles en un clic con confirmación visual y scroll suave hacia movimientos recientes.
  - Historial filtrable por categoría (`Todos`, `Transferencia`, `Depósitos`, `Tarjeta`).
- **CI/CD Automatizado:**
  - Compilación y deploy automáticos en **GitHub Pages** en cada push a `main` mediante GitHub Actions.

---

## Tecnologías Utilizadas

- **Core:** React 19, TypeScript, Vite 8
- **Enrutamiento:** React Router v7 (`HashRouter`, rutas anidadas con Layouts y `Outlet`)
- **Estado Global:** React Context API (`AuthContext`, `BankingContext`) + `localStorage`
- **Estilos e Íconos:** CSS modular con Design Tokens (`Manrope`, `Inter`, `Space Mono`) y `lucide-react`
- **CI/CD:** GitHub Actions + GitHub Pages

---

## Arquitectura del Proyecto

```text
src/
├── assets/          # Recursos gráficos y logos
├── components/      # Componentes UI reutilizables (BalanceCard, AccountDetailCard, Card, Modales, etc.)
├── context/         # Estado global separado por dominio (AuthContext, BankingContext)
├── layout/          # Marcos persistentes (MainLayout, AuthLayout, Sidebar, TopHeader)
├── pages/           # Vistas por ruta (Dashboard, Account, Cards, Transfers, Login, Register)
├── routes/          # Guardias de navegación (ProtectedRoute, PublicRoute)
├── types/           # Interfaces TypeScript de dominio (Transaction, User, StoredUser)
└── utils/           # Utilidades puras (formatters.ts, generator.ts)
```

---

## Instalación y Ejecución Local

```bash
# 1. Clonar el repositorio
git clone https://github.com/nahulamorte/Architect-Finance.git
cd Architect-Finance

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

Para generar el build de producción:

```bash
npm run build
```

---

## Hoja de Ruta (Roadmap)

- [x] **Fase 1:** Layout base de Dashboard, Arquitectura de Componentes y Design Tokens
- [x] **Fase 2:** Interactividad, Validaciones, Modo Oscuro y Persistencia en `localStorage`
- [x] **Fase 3 (En progreso):** Navegación Multiruta, Autenticación Mock, Vista de Cuentas y CI/CD en GitHub Pages
  - [ ] Completar vista de Tarjetas (`/cards`: selección, revelado de CVV, pago de resumen y límites)
  - [ ] Modal de Perfil de Usuario (visualización de datos y edición de alias)
  - [ ] Vistas dedicadas de Transferencias y Pagos
- [ ] **Fase 4:** Backend REST API + Autenticación JWT + Base de Datos SQL
