import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const hero = readFileSync("components/hero.tsx", "utf8");

describe("homepage hero", () => {
  it("uses the official copper lockup with the locked Saturday headline and calls to action", () => {
    expect(hero).toContain("BrandLogoLockup");
    expect(hero).toContain('tone="copper"');
    expect(hero).toContain("Small-Batch Sourdough, Baked for Saturday Morning.");
    expect(hero).toContain("See Next Bake's Menu");
    expect(hero).toContain("/catalog/ai-previews/cinnamon-pecan-bread.jpg");
  });
});
