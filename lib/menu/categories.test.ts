import { describe, expect, it } from "vitest";
import catalogItems from "@/data/catalog-items.json";
import { MENU_TABS, filterItemsByTab, mapMenuCategory, rotationBadgeForItem } from "./categories";
import { fromCatalogItem } from "./next-bake-items";
import { getPublicCatalogItems } from "@/lib/catalog/catalog";
import type { BakeCatalogItem } from "@/lib/catalog/types";

describe("menu category mapping", () => {
  it("maps every current catalog item onto a Next Bake Menu tab", () => {
    const items = getPublicCatalogItems(catalogItems as BakeCatalogItem[]).map(fromCatalogItem);
    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(MENU_TABS).toContain(item.menuCategory);
    }
    expect(items.find((item) => item.name === "Sourdough Bread Flight")?.menuCategory).toBe("Flights");
    expect(items.find((item) => item.name === "Scone Flight")?.menuCategory).toBe("Flights");
    expect(items.find((item) => item.name === "Orange Cinnamon Rolls")?.menuCategory).toBe("Sweet Rolls");
    expect(items.find((item) => item.name === "Cosmic Brownie")?.menuCategory).toBe("Cookies & Brownies");
    expect(items.find((item) => item.name === "Classic Original Sourdough")?.menuCategory).toBe("Breads");
    expect(items.find((item) => item.name === "Lemon Blueberry Scones")?.menuCategory).toBe("Scones");
  });

  it("filters by the selected tab", () => {
    const items = [
      { menuCategory: "Breads" as const },
      { menuCategory: "Flights" as const }
    ];
    expect(filterItemsByTab(items, "All")).toHaveLength(2);
    expect(filterItemsByTab(items, "Flights")).toEqual([{ menuCategory: "Flights" }]);
  });

  it("assigns rotation badges from item names", () => {
    expect(rotationBadgeForItem("Classic Original Sourdough")).toBe("Bakery Staple");
    expect(rotationBadgeForItem("Scone Flight")).toBe("Bakery Staple");
    expect(rotationBadgeForItem("Pumpkin Cobbler Scones")).toBe("Seasonal Favorite");
    expect(rotationBadgeForItem("Jalapeño Cheddar Bread")).toBe("Bi-Weekly Rotation");
  });

  it("keeps flights out of bread and scone tabs", () => {
    expect(mapMenuCategory("Sourdough Bread Flight", "Bread")).toBe("Flights");
    expect(mapMenuCategory("Scone Flight", "Scones")).toBe("Flights");
  });
});
