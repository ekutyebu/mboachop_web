# MboaChop Web

**MboaChop Web** is a web application for browsing local vendor menus, filtering meals and market produce, and managing a customer order basket with live FCFA totals and delivery calculation.

## Prerequisites

- **Node.js** (LTS)
- **npm**

## How to Run

From the `mboachop_web/` directory:

```sh
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser:

- `/` — Vendor menu page (*Chez Maman Suzanne*) with a spicy filter toggle
- `/menu.html` — Static HTML menu page
- `/basket.html` — Interactive customer basket and product catalogue

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Type-check and build production files into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript type-checking (`tsc --noEmit`) |
| `npm run test` | Run the automated Vitest test suite |
| `npm run ssr` | Render the vendor menu HTML on the server using Node |
| `npm run seed` | Validate the JSON seed data in `public/data/` |
