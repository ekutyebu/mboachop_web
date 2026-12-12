/**
 * @module filter-pref
 * Defensive `localStorage` persistence for the catalogue filter (`"all" | "Meal" | "Produce"`).
 * Uses `try/catch` so blocked or full browser storage never crashes the page.
 */
import type { Filter } from "../widget/toolbar.ts";

const KEY = "mboachop:catalogue-filter";

const isFilter = (value: unknown): value is Filter =>
  value === "all" || value === "Meal" || value === "Produce";

export function rememberFilter(filter: Filter, storage = localStorage): void {
  try {
    storage.setItem(KEY, filter);
  } catch {
    // Storage unavailable or full: fail silently.
  }
}

export function lastFilter(storage = localStorage): Filter | undefined {
  try {
    const saved = storage.getItem(KEY);
    return isFilter(saved) ? saved : undefined;
  } catch {
    return undefined;
  }
}
