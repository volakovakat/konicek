import { describe, expect, it } from "vitest";
import { formatAge, formatDistance, formatMatchCount } from "./format";

describe("formatAge", () => {
  it.each([
    [1, "1 rok"],
    [2, "2 roky"],
    [4, "4 roky"],
    [5, "5 let"],
    [0, "0 let"],
    [3200, "3 200 let"],
  ])("%i → %s", (age, expected) => {
    expect(formatAge(age)).toBe(expected);
  });
});

describe("formatDistance", () => {
  it("pod kilometr ukáže metry", () => {
    expect(formatDistance(0.2)).toBe("200 m");
  });

  it("celé kilometry bez desetin", () => {
    expect(formatDistance(3)).toBe("3 km");
  });

  it("desetiny s čárkou", () => {
    expect(formatDistance(2.5)).toBe("2,5 km");
  });

  it("tisíce oddělené nezlomitelnou mezerou", () => {
    expect(formatDistance(1840)).toBe("1 840 km");
  });
});

describe("formatMatchCount", () => {
  it.each([
    [0, "0 shod"],
    [1, "1 shoda"],
    [3, "3 shody"],
    [5, "5 shod"],
    [22, "22 shod"],
  ])("%i → %s", (count, expected) => {
    expect(formatMatchCount(count)).toBe(expected);
  });
});
