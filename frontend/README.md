# Desk Frontend

Frontend application for **Desk** - An Internal HRMS & Work Management Platform.

Built with **Angular 21**, **nilaui**, and **Tailwind CSS**.

---

## Tech Stack

| Technology | Version |
|------------|---------|
| Angular | 21.x |
| nilaui | 0.0.13 |
| Tailwind CSS | 4.x |
| TypeScript | 5.9 |
| RxJS | 7.8 |

---

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Application runs at: **http://localhost:4200**

---

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start dev server (opens browser) |
| `npm run build` | Build for production |
| `npm run watch` | Build with watch mode |
| `npm run test` | Run unit tests (Vitest) |

---

## Environment Configuration

Environment files are in `src/environments/`:

```typescript
// environment.ts (development)
export const environment = {
    production: false,
    API_BASE_URL: 'http://localhost:3000/api'
};

// environment.prod.ts (production)
export const environment = {
    production: true,
    API_BASE_URL: 'https://api.yourproductiondomain.com/api'
};
```

---

## Project Structure

```
src/
├── app/
│   ├── core/           # Guards, interceptors, services
│   │   ├── guards/
│   │   ├── interceptors/
│   │   └── services/
│   ├── features/       # Role-based feature modules
│   │   ├── admin/
│   │   ├── hr/
│   │   ├── pm/
│   │   ├── tl/
│   │   ├── user/
│   │   ├── intern/
│   │   └── shared/     # Shared feature components
│   └── shared/         # Reusable UI components
│       └── components/
│           ├── base-layout/
│           ├── header/
│           └── sidebar/
├── environments/       # Environment configs
├── index.html
├── main.ts
└── styles.css
```

---

## Role-Based Dashboards

| Role | Route | Dashboard |
|------|-------|-----------|
| Admin | `/admin/*` | Admin Desk |
| HR | `/hr/*` | HR Desk |
| PM | `/pm/*` | PM Desk |
| TL | `/tl/*` | TL Desk |
| User | `/user/*` | User Desk |
| Intern | `/intern/*` | Intern Desk |

---

## Build Output

Production builds are output to `dist/desk-frontend/`.

```bash
npm run build
```
