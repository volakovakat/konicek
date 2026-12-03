import { describe, expect, it } from "vitest";
import type { Horse } from "../data/horses";
import { decide, initialDeck } from "./deck";
import {
  loadDeck,
  parseDeck,
  saveDeck,
  serializeDeck,
  STORAGE_KEY,
} from "./storage";

const horse = (id: string, likesYou: boolean): Horse => ({
  id,
  name: id,
  age: 5,
  breed: "Hafling",
  distanceKm: 1,
  likesYou,
  bio: "",
  interests: [],
  photo: "",
  photoAlt: "",
});

const stable = [horse("bara", true), horse("pepik", false), horse("max", true)];

function fakeStorage() {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe("parseDeck", () => {
  it("přežije cestu tam a zpátky", () => {
    const state = decide(decide(initialDeck, stable, true), stable, false);
    expect(parseDeck(serializeDeck(state), stable)).toEqual(state);
  });

  it.each([null, "", "{nesmysl", "42", "null", '"seno"'])(
    "rozbitá data (%j) → prázdný balíček",
    (raw) => {
      expect(parseDeck(raw, stable)).toEqual(initialDeck);
    },
  );

  it("zahodí shody s koňmi, kteří ze stáje zmizeli, a duplicity", () => {
    const raw = JSON.stringify({
      index: 0,
      matchIds: ["bara", "duch", "bara", 7],
      history: [],
    });
    expect(parseDeck(raw, stable).matchIds).toEqual(["bara"]);
  });

  it("když historie nesedí na stáj, nechá shody a začne od začátku", () => {
    const raw = JSON.stringify({
      index: 1,
      matchIds: ["max"],
      history: [{ horseId: "max", liked: true, newMatch: true }],
    });
    expect(parseDeck(raw, stable)).toEqual({
      index: 0,
      matchIds: ["max"],
      history: [],
    });
  });

  it("index mimo stáj nebo nesedící s historií → od začátku", () => {
    const tooFar = JSON.stringify({ index: 9, matchIds: [], history: [] });
    expect(parseDeck(tooFar, stable).index).toBe(0);
  });
});

describe("loadDeck a saveDeck", () => {
  it("uložené rozhodnutí se po „obnovení“ načte", () => {
    const storage = fakeStorage();
    const state = decide(initialDeck, stable, true);
    saveDeck(storage, state);
    expect(storage.data.has(STORAGE_KEY)).toBe(true);
    expect(loadDeck(storage, stable)).toEqual(state);
  });

  it("bez úložiště začne nanovo a uložení nic neshodí", () => {
    expect(loadDeck(undefined, stable)).toEqual(initialDeck);
    expect(() => saveDeck(undefined, initialDeck)).not.toThrow();
  });

  it("úložiště, které hází chyby, appku neshodí", () => {
    const broken = {
      getItem: () => {
        throw new Error("zakázáno");
      },
      setItem: () => {
        throw new Error("plno");
      },
    };
    expect(loadDeck(broken, stable)).toEqual(initialDeck);
    expect(() => saveDeck(broken, initialDeck)).not.toThrow();
  });
});
