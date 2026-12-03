import { describe, expect, it } from "vitest";
import { decisionAnnouncement, introduce } from "./announce";

const trojan = { name: "Trojan", age: 3200, breed: "Trojský kůň (dřevěný)" };

describe("introduce", () => {
  it("řekne jméno, věk se správnou jednotkou a plemeno", () => {
    expect(introduce(trojan)).toBe("Trojan, 3 200 let, Trojský kůň (dřevěný).");
  });
});

describe("decisionAnnouncement", () => {
  it("u shody ji oznámí a představí dalšího koně", () => {
    expect(decisionAnnouncement({ name: "Bára" }, "match", trojan)).toBe(
      "Je to shoda! Ty a Bára se máte rádi. Další: Trojan, 3 200 let, Trojský kůň (dřevěný).",
    );
  });

  it("na konci stáje řekne, že došli koně", () => {
    expect(decisionAnnouncement({ name: "Líza" }, "nope", undefined)).toBe(
      "Líza jde z kola ven. Došli koně.",
    );
  });
});
