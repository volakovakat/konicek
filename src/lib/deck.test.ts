import { describe, expect, it } from "vitest";
import type { Horse } from "../data/horses";
import {
  currentHorse,
  decide,
  initialDeck,
  justMatchedId,
  lastDirection,
  remainingCount,
  restart,
  undo,
} from "./deck";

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

const stable = [horse("bara", true), horse("pepik", false)];

describe("decide", () => {
  it("posune na dalšího koně", () => {
    const next = decide(initialDeck, stable, false);
    expect(currentHorse(next, stable)?.id).toBe("pepik");
  });

  it("♥ koni, který tě má rád, přidá shodu", () => {
    expect(decide(initialDeck, stable, true).matchIds).toEqual(["bara"]);
  });

  it("♥ koni, který tě nemá rád, shodu nepřidá", () => {
    const afterBara = decide(initialDeck, stable, false);
    expect(decide(afterBara, stable, true).matchIds).toEqual([]);
  });

  it("po posledním koni stáj dojde a další rozhodnutí nic nedělá", () => {
    const end = decide(decide(initialDeck, stable, true), stable, true);
    expect(currentHorse(end, stable)).toBeUndefined();
    expect(decide(end, stable, true)).toBe(end);
  });
});

describe("undo", () => {
  it("vrátí koně zpátky a zruší shodu, kterou přinesl", () => {
    const back = undo(decide(initialDeck, stable, true));
    expect(currentHorse(back, stable)?.id).toBe("bara");
    expect(back.matchIds).toEqual([]);
  });

  it("bez historie nic nedělá", () => {
    expect(undo(initialDeck)).toBe(initialDeck);
  });
});

describe("restart", () => {
  it("začne od prvního koně, shody nechá a znovu je nezdvojí", () => {
    const end = decide(decide(initialDeck, stable, true), stable, false);
    const again = decide(restart(end), stable, true);
    expect(again.matchIds).toEqual(["bara"]);
    expect(undo(again).matchIds).toEqual(["bara"]);
  });
});

describe("remainingCount", () => {
  it("odečítá rozhodnuté koně a na konci je nula", () => {
    expect(remainingCount(initialDeck, stable)).toBe(2);
    const one = decide(initialDeck, stable, false);
    expect(remainingCount(one, stable)).toBe(1);
    expect(remainingCount(decide(one, stable, false), stable)).toBe(0);
  });
});

describe("justMatchedId", () => {
  it("po ♥ koni, který tě chce, vrátí jeho id", () => {
    expect(justMatchedId(decide(initialDeck, stable, true))).toBe("bara");
  });

  it("po ✕ nebo neopětovaném ♥ nic", () => {
    expect(justMatchedId(decide(initialDeck, stable, false))).toBeUndefined();
    const afterBara = decide(initialDeck, stable, false);
    expect(justMatchedId(decide(afterBara, stable, true))).toBeUndefined();
  });

  it("opakovaná shoda po restartu okno znovu neotevře", () => {
    const end = decide(decide(initialDeck, stable, true), stable, false);
    expect(justMatchedId(decide(restart(end), stable, true))).toBeUndefined();
  });

  it("na začátku nic", () => {
    expect(justMatchedId(initialDeck)).toBeUndefined();
  });
});

describe("lastDirection", () => {
  it("po ♥ doprava, po ✕ doleva", () => {
    expect(lastDirection(decide(initialDeck, stable, true))).toBe(1);
    expect(lastDirection(decide(initialDeck, stable, false))).toBe(-1);
  });

  it("bez historie nic", () => {
    expect(lastDirection(initialDeck)).toBeUndefined();
  });
});
