import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const menu = readFileSync("components/next-bake-menu.tsx", "utf8");
const header = readFileSync("components/site-header.tsx", "utf8");
const sticky = readFileSync("components/sticky-order.tsx", "utf8");
const footer = readFileSync("components/site-footer.tsx", "utf8");
const hero = readFileSync("components/hero.tsx", "utf8");

describe("between-drops pre-order gating", () => {
  it("renders Pre-Order actions only when the drop is live", () => {
    expect(menu).toContain("const isDropLive = isBakeDropLive(bakeStatus)");
    expect(menu).toContain("{isDropLive ? (");
    expect(menu).toContain("Pre-Order");
    expect(menu).toContain("BETWEEN_DROPS_CTA");
    expect(menu).toContain("BAKE_DROP_LIST_HREF");
    expect(menu).toContain("Pre-orders aren&apos;t open yet");
    expect(menu).not.toContain("Orders open on drop days");
    expect(menu).toContain("showLiveDot={isDropLive}");
  });

  it("uses Get Notified About Next Bake for between-drops CTAs", () => {
    expect(header).toContain("BETWEEN_DROPS_CTA");
    expect(hero).toContain("BETWEEN_DROPS_CTA");
    expect(sticky).toContain("BETWEEN_DROPS_CTA");
    expect(footer).toContain("BETWEEN_DROPS_CTA");
  });
});
