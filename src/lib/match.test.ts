import { describe, expect, it } from "vitest";
import { isMatch } from "./match";

describe("isMatch", () => {
  it("♥ a kůň tě chce = shoda", () => {
    expect(isMatch({ likesYou: true }, true)).toBe(true);
  });

  it("♥, ale kůň nechce = nic", () => {
    expect(isMatch({ likesYou: false }, true)).toBe(false);
  });

  it("✕ nikdy není shoda", () => {
    expect(isMatch({ likesYou: true }, false)).toBe(false);
  });
});
