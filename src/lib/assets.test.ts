import { describe, expect, it } from "vitest";
import { assetUrl } from "./assets";

describe("assetUrl", () => {
  it("v kořeni nechá cestu, jak je", () => {
    expect(assetUrl("/kone/bara.svg", "/")).toBe("/kone/bara.svg");
  });

  it("na podadrese ji předřadí", () => {
    expect(assetUrl("/kone/bara.svg", "/konicek/")).toBe(
      "/konicek/kone/bara.svg",
    );
  });

  it("zvládne cestu bez lomítka i base bez koncového lomítka", () => {
    expect(assetUrl("ty.svg", "/konicek")).toBe("/konicek/ty.svg");
  });

  it("absolutní adresy a data URL nechá být", () => {
    expect(assetUrl("https://example.com/a.svg", "/konicek/")).toBe(
      "https://example.com/a.svg",
    );
    expect(assetUrl("data:image/svg+xml,x", "/konicek/")).toBe(
      "data:image/svg+xml,x",
    );
  });
});
