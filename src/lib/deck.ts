import type { Horse } from "../data/horses";
import { isMatch } from "./match";

export type Decision = {
  horseId: string;
  liked: boolean;
  /** Jestli tohle rozhodnutí přidalo novou shodu (kvůli vracení). */
  newMatch: boolean;
};

export type DeckState = {
  /** Kolikátý kůň je na řadě; rovná se `horses.length`, když stáj došla. */
  index: number;
  /** Id koní, se kterými je shoda, bez duplicit. */
  matchIds: readonly string[];
  /** Rozhodnutí v tomhle průchodu stájí, poslední na konci. */
  history: readonly Decision[];
};

export const initialDeck: DeckState = { index: 0, matchIds: [], history: [] };

export function currentHorse(
  state: DeckState,
  horses: readonly Horse[],
): Horse | undefined {
  return horses[state.index];
}

export function decide(
  state: DeckState,
  horses: readonly Horse[],
  liked: boolean,
): DeckState {
  const horse = currentHorse(state, horses);
  if (!horse) return state;

  const newMatch = isMatch(horse, liked) && !state.matchIds.includes(horse.id);
  return {
    index: state.index + 1,
    matchIds: newMatch ? [...state.matchIds, horse.id] : state.matchIds,
    history: [...state.history, { horseId: horse.id, liked, newMatch }],
  };
}

/** Vrátí posledního koně zpátky na řadu a zruší shodu, kterou přinesl. */
export function undo(state: DeckState): DeckState {
  const last = state.history.at(-1);
  if (!last) return state;

  return {
    index: state.index - 1,
    matchIds: last.newMatch
      ? state.matchIds.filter((id) => id !== last.horseId)
      : state.matchIds,
    history: state.history.slice(0, -1),
  };
}

/** Nový průchod stájí od začátku; shody zůstávají. */
export function restart(state: DeckState): DeckState {
  return { index: 0, matchIds: state.matchIds, history: [] };
}

/** Kolik koní v tomhle průchodu stájí ještě čeká na rozhodnutí. */
export function remainingCount(
  state: DeckState,
  horses: readonly Horse[],
): number {
  return Math.max(0, horses.length - state.index);
}

/** Id koně, se kterým právě vznikla nová shoda (poslední rozhodnutí), jinak `undefined`. */
export function justMatchedId(state: DeckState): string | undefined {
  const last = state.history.at(-1);
  return last?.newMatch ? last.horseId : undefined;
}

/** Kam odešel naposledy rozhodnutý kůň (1 doprava ♥, -1 doleva ✕), aby se při vracení vrátil z té strany. */
export function lastDirection(state: DeckState): 1 | -1 | undefined {
  const last = state.history.at(-1);
  if (!last) return undefined;
  return last.liked ? 1 : -1;
}
