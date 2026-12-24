import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const hero = readFileSync("components/hero.tsx", "utf8");
const siteContent = readFileSync("content/site-content.ts", "utf8");

describe("homepage hero", () => {
  it("uses the official copper lockup with the locked Saturday headline and calls to action", () => {
    expect(hero).toContain("BrandLogoLockup");
    expect(hero).toContain('tone="copper"');
    expect(hero).toContain("Small-Batch Sourdough, Baked for Saturday Morning.");
    expect(hero).toContain("See Next Bake's Menu");
    expect(hero).toContain("heroContent.image.src");
    expect(siteContent).toContain("/images/hero-loaf-sign-clean.jpg");
    expect(hero).toContain("aspect-[4/3]");
    expect(hero).toContain("object-cover object-top");
    expect(hero).not.toContain("orange-cinnamon-rolls-4-pack.webp");
  });
});
