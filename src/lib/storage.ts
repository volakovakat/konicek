import type { Horse } from "../data/horses";
import { initialDeck, type Decision, type DeckState } from "./deck";

export const STORAGE_KEY = "konicek:deck:v1";

type ReadableStorage = Pick<Storage, "getItem">;
type WritableStorage = Pick<Storage, "setItem">;

function isDecision(value: unknown): value is Decision {
  if (typeof value !== "object" || value === null) return false;
  const d = value as Record<string, unknown>;
  return (
    typeof d.horseId === "string" &&
    typeof d.liked === "boolean" &&
    typeof d.newMatch === "boolean"
  );
}

export function serializeDeck(state: DeckState): string {
  return JSON.stringify(state);
}

/**
 * Přečte uložený stav a ověří ho proti aktuální stáji. Rozbitá data vrátí
 * prázdný balíček; když se mezitím změnilo pořadí koní, shody nechá
 * a stáj projede od začátku.
 */
export function parseDeck(
  raw: string | null,
  horses: readonly Horse[],
): DeckState {
  if (!raw) return initialDeck;

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return initialDeck;
  }
  if (typeof data !== "object" || data === null) return initialDeck;
  const { index, matchIds, history } = data as Record<string, unknown>;

  const known = new Set(horses.map((h) => h.id));
  const matches = Array.isArray(matchIds)
    ? [
        ...new Set(
          matchIds.filter(
            (id): id is string => typeof id === "string" && known.has(id),
          ),
        ),
      ]
    : [];

  const historyFits =
    Number.isInteger(index) &&
    Array.isArray(history) &&
    history.length === index &&
    (index as number) <= horses.length &&
    history.every((d, i) => isDecision(d) && d.horseId === horses[i].id);

  if (!historyFits) return { index: 0, matchIds: matches, history: [] };

  // Shoda z historie, která už v seznamu shod není, by se při vracení špatně odečetla.
  const cleanHistory = (history as Decision[]).map((d) => ({
    ...d,
    newMatch: d.newMatch && matches.includes(d.horseId),
  }));
  return { index: index as number, matchIds: matches, history: cleanHistory };
}

/** Načte stav z úložiště; když úložiště chybí nebo nejde číst, začne nanovo. */
export function loadDeck(
  storage: ReadableStorage | undefined,
  horses: readonly Horse[],
): DeckState {
  try {
    return parseDeck(storage?.getItem(STORAGE_KEY) ?? null, horses);
  } catch {
    return initialDeck;
  }
}

/** Uloží stav; plné nebo zakázané úložiště (anonymní okno) appku neshodí. */
export function saveDeck(
  storage: WritableStorage | undefined,
  state: DeckState,
): void {
  try {
    storage?.setItem(STORAGE_KEY, serializeDeck(state));
  } catch {
    // Bez paměti se dá žít, jen si koně po obnovení nebudeme pamatovat.
  }
}

/** `localStorage`, pokud ho prohlížeč pustí (v sandboxu nebo s vypnutými cookies hází chybu). */
export function browserStorage(): Storage | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}
