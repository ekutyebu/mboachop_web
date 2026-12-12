# MboaChop Web — RIA 305 / 306 Unified Project (Units 1–3)

This repository (`mboachop_web/`) is the unified **MboaChop Web** front-end project for **RIA 305 (Theory)** and **RIA 306 (Lab)**, covering **Unit 1**, **Unit 2**, and **Unit 3**, including all **15 "Try it" exercises** (`ex01`–`ex05` per unit) with full inline documentation.

---

## Same Project Folder or Different Project Folders?

**All units are built in the SAME project folder (`mboachop_web/`).**

Per `COURSE_MAP.md` (§6) and the Unit 2 / Unit 3 workbooks:
- Each unit/lab extends **one single repository** incrementally (`v0.1.0` in Unit 1 → `v0.2.0` in Unit 2 → `v0.3.0` in Unit 3, and continuing through Unit 14).
- The `course_materials/RIA_Unit_01..03/.../theory/unitNN/project/` directories are **self-contained reference snapshots** showing the repository state at the end of each unit, not separate apps you are meant to split apart.
- Inside `mboachop_web/src/checkpoints/`, tests are grouped by unit (`unit1/`, `unit2/`, `unit3/`) so all unit checkpoints and exercise acceptance tests coexist in one project without filename collisions.

---

## Quick Commands

Run all commands from inside `mboachop_web/`:

```sh
npm run typecheck         # Type-check all units & exercises (tsc --noEmit)
npm run seed              # Validate public/data/*.json against Unit 2 Zod schemas
npm test                  # Run the full Vitest suite (Units 1–3 + all 15 exercises)
npm test -- unit1/ex      # Run only Unit 1 exercises (ex01–ex05)
npm test -- unit2/ex      # Run only Unit 2 exercises (ex01–ex05)
npm test -- unit3/ex      # Run only Unit 3 exercises (ex01–ex05)
npm run build             # Type-check and build both MPA/SPA pages into dist/
npm run dev               # Start Vite dev server (/, /menu.html, /basket.html)
```

---

## Unit-by-Unit & Exercise-by-Exercise Guide

### Unit 1 — The Web Platform and RIA Architecture (`v0.1.0`)

**What Unit 1 builds:** Chez Maman Suzanne's vendor menu delivered three ways — hand-written MPA (`public/menu.html`), client-rendered SPA (`index.html` + `src/main.ts`), and server-rendered HTML (`scripts/ssr.ts` + `src/menu/render-html.ts`) — alongside Critical Rendering Path (`src/lib/crp.ts`) and Event Loop (`src/lab/event-loop.ts`, `src/lab/long-task.ts`) experiments.  
**Unit 1 step checkpoints:** `src/checkpoints/unit1/step01-toolchain.test.ts` through `step12-git.test.ts`.

| Exercise | Title | Implementation File | Test File | Key Concepts & Steps |
|---|---|---|---|---|
| **Unit 1 — `ex01`** | Vendor Opening Hours | `src/lib/opening.ts` | `src/checkpoints/unit1/ex01-opening.test.ts` | Uses `Pick<Vendor, "opensAt" \| "closesAt">` and lexicographical `"HH:MM"` comparison (`opensAt <= time && time < closesAt`; inclusive open, exclusive close). |
| **Unit 1 — `ex02`** | Event Loop Order with `async`/`await` | `src/lab/pay.ts` | `src/checkpoints/unit1/ex02-pay.test.ts` | Models `payClicked(log)`: synchronous code runs until `await`, yields to caller, drains microtasks (`queueMicrotask`, `await` continuation, `.then()`), then runs macrotask (`setTimeout(..., 0)`). |
| **Unit 1 — `ex03`** | Defensive `localStorage` Persistence | `src/lib/last-vendor.ts` | `src/checkpoints/unit1/ex03-last-vendor.test.ts` | Persists `"mboachop:last-vendor"` with injectable `storage` parameter and `try/catch` guards against `SecurityError` / `QuotaExceededError`. |
| **Unit 1 — `ex04`** | HTTP Cache Revalidation with `ETag` | `src/lib/revalidate.ts` | `src/checkpoints/unit1/ex04-revalidate.test.ts` | Sends `If-None-Match: <etag>` via `fetchFn` and returns `response.status === 304` (`304 Not Modified` = still fresh, `200 OK` = stale). |
| **Unit 1 — `ex05`** | Minimal HTTP SSR Server (Challenge) | `src/server/menu-server.ts` | `src/checkpoints/unit1/ex05-menu-server.test.ts` | Uses `node:http` `createServer`: serves `renderMenuPage(menu)` on `GET /menu` (`200`, `text/html; charset=utf-8`) and `{ "detail": "Not Found" }` (`404`, `application/json`) otherwise. |

---

### Unit 2 — TypeScript for the Browser (`v0.2.0`)

**What Unit 2 adds:** Strict TypeScript domain models (`src/model/catalogue.ts`, `orders.ts`, `guards.ts`, `status.ts`), runtime Zod boundary schemas (`src/model/schemas.ts`), typed `fetchJson<T>` (`src/lib/fetch-json.ts`), `loadShop` (`src/lib/load-shop.ts`), immutable basket & FCFA totals (`src/basket/basket.ts`, `totals.ts`), and seed validation (`scripts/check-seed.ts`, `public/data/{products,orders,vendors}.json`).  
**Unit 2 step checkpoints:** `src/checkpoints/unit2/step01-setup.test.ts` through `step12-properties.test.ts`.

| Exercise | Title | Implementation File | Test File | Key Concepts & Steps |
|---|---|---|---|---|
| **Unit 2 — `ex01`** | Meals Clarisse Can Afford | `src/model/filters.ts` | `src/checkpoints/unit2/ex01-meals.test.ts` | User-defined type predicate `isMeal(product): product is Meal` narrowing `Product = Meal \| Produce`, plus `mealsFor(products, { spicy, maxPrice })` filtering available meals. |
| **Unit 2 — `ex02`** | A Vendor Schema | `src/model/vendor-schema.ts` | `src/checkpoints/unit2/ex02-vendor.test.ts` | `z.strictObject` rejecting unknown keys, UUID/phone (`^6[0-9]{8}$`)/`"HH:MM"` regex checks, `.refine(v => v.opensAt < v.closesAt)` targeting `["closesAt"]`, and `z.infer`. |
| **Unit 2 — `ex03`** | A Note for the Vendor (Omitted, Never Null) | `src/basket/note.ts` | `src/checkpoints/unit2/ex03-note.test.ts` | Enforces `MAX_NOTE = 140`, returns discriminated union `NoteResult`, and omits `note` completely when trimmed text is empty (platform rule: omitted, never `null`). |
| **Unit 2 — `ex04`** | A Generic `groupBy` | `src/lib/group-by.ts` | `src/checkpoints/unit2/ex04-group-by.test.ts` | Generic `groupBy<T, K>(items: Iterable<T>, keyOf: (item: T) => K): Map<K, T[]>` grouping any iterable without `any`. |
| **Unit 2 — `ex05`** | Price Every Seed Order (Challenge) | `src/lib/price-orders.ts` | `src/checkpoints/unit2/ex05-price-orders.test.ts` | Composes `loadShop(fetchFn)`, `priceIndex`, `totals` (items + 500 FCFA delivery), lexicographical UTC `Z` sorting, and `formatFcfa` row formatting. |

---

### Unit 3 — DOM, Events and Accessibility (`v0.3.0`)

**What Unit 3 adds:** A second Vite entry page (`basket.html` + `public/basket.css` + `src/customer.ts`), a vanilla-DOM accessible basket widget (`src/widget/` — 8 modules with delegated `submit`/`click` handlers, custom `basketchange` events, polite `role="status"` live region, roving `tabindex` toolbar, and focus-after-removal repair), event propagation lab (`src/lab/propagation.ts`), and accessibility/contrast auditors (`src/a11y/audit.ts`, `src/a11y/contrast.ts`).  
**Unit 3 step checkpoints:** `src/checkpoints/unit3/step01-page.test.ts` through `step12-checks.test.ts`.

| Exercise | Title | Implementation File | Test File | Key Concepts & Steps |
|---|---|---|---|---|
| **Unit 3 — `ex01`** | Grade a Colour Pair | `src/a11y/grade.ts` | `src/checkpoints/unit3/ex01-grade.test.ts` | Rounds `contrast(fg, bg)` to 2 decimals and classifies into `"AAA"` (`>= 7`), `"AA"` (`>= 4.5`), `"AA large text only"` (`>= 3`), or `"fail"` (`< 3`). |
| **Unit 3 — `ex02`** | An `img` Alt Rule | `src/a11y/images.ts` | `src/checkpoints/unit3/ex02-images.test.ts` | Queries `img:not([alt])` so decorative `alt=""` passes while missing `alt` attributes produce a `{ rule: "alt", message }` `Finding`. |
| **Unit 3 — `ex03`** | Escape Resets a Quantity | `src/widget/escape.ts` | `src/checkpoints/unit3/ex03-escape.test.ts` | Delegated `keydown` listener on `catalogue`; when `Escape` is pressed in an `HTMLInputElement`, resets `box.value = "1"` and calls `box.select()`. |
| **Unit 3 — `ex04`** | Delete Removes a Line | `src/widget/delete-key.ts` | `src/checkpoints/unit3/ex04-delete-key.test.ts` | Delegated `keydown` listener on `lines`; pressing `Delete` finds `.closest("li")` and clicks `[data-action="remove"]` so live status and focus rules fire automatically. |
| **Unit 3 — `ex05`** | A Debounced Status Line (Challenge) | `src/widget/quiet-status.ts` | `src/checkpoints/unit3/ex05-quiet-status.test.ts` | Debounces rapid `basketchange` events (`clearTimeout` + `setTimeout(..., delay)`) before writing `message(detail)` to `role="status"` so screen readers announce only the settled state. |
