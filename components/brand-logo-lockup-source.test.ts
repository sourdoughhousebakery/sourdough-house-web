import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const lockup = readFileSync("components/brand-logo-lockup.tsx", "utf8");
const footer = readFileSync("components/site-footer.tsx", "utf8");
const header = readFileSync("components/site-header.tsx", "utf8");

describe("brand logo lockup", () => {
  it("renders the official filed lockup files instead of split CSS masks", () => {
    expect(lockup).toContain("/brand/logo-sourdough-house-bakery-${tone}.webp");
    expect(lockup).toContain("/brand/logo-sourdough-house-bakery-${tone}.png");
    expect(lockup).not.toContain("maskImage");
    expect(lockup).not.toContain("scaleY");
  });

  it("keeps the navigation as a text wordmark and uses the Double Oak trees in the footer", () => {
    expect(header).toContain("siteConfig.name");
    expect(header).not.toContain("BrandLogoLockup");
    expect(footer).toContain("/brand/double-oak-trees.svg");
    expect(footer).toContain("Double Oak, Texas · Sourdough House Bakery");
  });
});
