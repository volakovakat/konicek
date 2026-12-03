import { describe, expect, it } from "vitest";
import type { Horse } from "../data/horses";
import { freeSlots, matchedHorses } from "./matches";

const horse = (id: string): Horse => ({
  id,
  name: id,
  age: 5,
  breed: "Hafling",
  distanceKm: 1,
  likesYou: true,
  bio: "",
  interests: [],
  photo: "",
  photoAlt: "",
});

const stable = [horse("bara"), horse("trojan"), horse("doubek")];

describe("matchedHorses", () => {
  it("vrátí koně v pořadí shod, ne v pořadí stáje", () => {
    const ids = matchedHorses(["doubek", "bara"], stable).map((h) => h.id);
    expect(ids).toEqual(["doubek", "bara"]);
  });

  it("neznámé id přeskočí", () => {
    expect(matchedHorses(["duch", "trojan"], stable).map((h) => h.id)).toEqual([
      "trojan",
    ]);
  });

  it("bez shod prázdný seznam", () => {
    expect(matchedHorses([], stable)).toEqual([]);
  });
});

describe("freeSlots", () => {
  it.each([
    [0, 3],
    [1, 2],
    [2, 1],
    [3, 3],
    [5, 1],
    [6, 3],
  ])("%i shod ve 3 sloupcích → %i volných míst", (count, expected) => {
    expect(freeSlots(count, 3)).toBe(expected);
  });
});
