# MboaChop Web

**MboaChop Web** is the web front end for MboaChop, a local food and market-produce ordering platform. It provides a vendor menu, an interactive customer basket with live FCFA totals, and server-side rendering support.

---

## Prerequisites

- **Node.js** (LTS) and **npm**

---

## Getting Started & Commands

Run all commands from the `mboachop_web/` directory:

```sh
npm install          # Install dependencies (run once)
npm run dev          # Start the local Vite development server
```

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server (default `http://localhost:5173/`) |
| `npm run build` | Type-check (`tsc --noEmit`) and build production assets into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |
| `npm run typecheck` | Run TypeScript type-checking without emitting files |
| `npm run test` | Run the full Vitest test suite |
| `npm run ssr` | Render the vendor menu HTML to stdout using Node |
| `npm run seed` | Validate JSON data files in `public/data/` against Zod schemas |

---

## Pages & Features

Once `npm run dev` is running, the following pages are available:

- **`/` ([index.html](index.html))** — Client-rendered vendor menu for *Chez Maman Suzanne* with a **Spicy only** filter toggle and FCFA price formatting.
- **`/menu.html` ([public/menu.html](public/menu.html))** — Static HTML version of the vendor menu that works without JavaScript.
- **`/basket.html` ([basket.html](basket.html))** — Customer ordering & basket page featuring:
  - Category filter toolbar (`All`, `Meals`, `Produce`) with keyboard navigation
  - Product catalogue with quantity inputs and availability status
  - Live basket with `+` / `-` / `Remove` controls, keyboard shortcuts (`Escape` to reset quantity, `Delete` to remove a line), screen-reader status announcements, and automatic FCFA subtotal + 500 FCFA delivery calculation

---

## Project Structure

| Path | Purpose |
|---|---|
| `index.html` | Entry HTML for the client-rendered menu page |
| `basket.html` | Entry HTML for the customer basket page |
| `public/` | Static assets (`menu.html`, `menu.css`, `basket.css`) and JSON data (`public/data/*.json`) |
| `src/main.ts` | Client-side entry point for `index.html` |
| `src/customer.ts` | Client-side entry point for `basket.html` |
| `src/model/` | TypeScript types, type guards, and Zod validation schemas for products, vendors, and orders |
| `src/basket/` | Immutable basket operations, line notes, and FCFA total calculations |
| `src/widget/` | Accessible DOM basket widget, toolbar, focus management, and live status region |
| `src/menu/` | DOM and HTML-string menu renderers |
| `src/a11y/` | Accessibility audit rules and WCAG colour contrast helpers |
| `src/lib/` | Shared utilities (`money.ts`, `fetch-json.ts`, `load-shop.ts`, `opening.ts`, `last-vendor.ts`, `revalidate.ts`, `group-by.ts`, `price-orders.ts`, etc.) |
| `src/server/` | Minimal `node:http` SSR server (`menu-server.ts`) |
| `src/checkpoints/` | Automated Vitest test suites |
| `scripts/` | CLI scripts for SSR (`ssr.ts`) and seed validation (`check-seed.ts`) |
| `vite.config.ts` | Vite multi-page build configuration (`index.html` and `basket.html`) |
