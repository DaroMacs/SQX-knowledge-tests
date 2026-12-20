export type StoredResult = { score: number; total: number; date: string };

const KEY = "evaluaciones:results";
export const RESULTS_EVENT = "evaluaciones:results";

export function readResults(): Record<string, StoredResult> {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveResult(slug: string, result: StoredResult) {
  try {
    const all = readResults();
    all[slug] = result;
    window.localStorage.setItem(KEY, JSON.stringify(all));
    window.dispatchEvent(new Event(RESULTS_EVENT));
  } catch {
    /* almacenamiento no disponible: se ignora */
  }
}
