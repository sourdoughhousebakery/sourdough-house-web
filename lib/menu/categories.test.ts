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
    expect(items).toHaveLength(28);
    expect(items.filter((item) => item.menuCategory === "Sweet Rolls").map((item) => item.name)).toEqual([
      "Classic Cinnamon Rolls",
      "Orange Cinnamon Rolls",
      "Cinnamon Pecan Rolls",
      "Blueberry Lemon Sweet Rolls",
      "Strawberry Sweet Rolls"
    ]);
    expect(items.filter((item) => item.menuCategory === "Breads")).toHaveLength(6);
    expect(items.filter((item) => item.menuCategory === "Scones")).toHaveLength(6);
    expect(items.filter((item) => item.menuCategory === "Cookies & Brownies")).toHaveLength(6);
    expect(items.find((item) => item.name === "Cosmic Brownie")?.menuCategory).toBe("Cookies & Brownies");
    expect(items.find((item) => item.name === "Birthday Cake Cookies")?.menuCategory).toBe("Cookies & Brownies");
    expect(items.filter((item) => item.menuCategory === "Flights & Boxes")).toHaveLength(5);
    expect(items.find((item) => item.name === "Sourdough Bread Flight")?.menuCategory).toBe("Flights & Boxes");
    expect(items.find((item) => item.name === "Sourdough Cookie Box: 2 Dozen Mixed Box")?.menuCategory).toBe("Flights & Boxes");
    expect(items.find((item) => item.name === "English Muffins (4-Pack)")?.menuCategory).toBe("Breads");
    expect(items.find((item) => item.name === "Classic Original Sourdough")?.menuCategory).toBe("Breads");
    expect(items.find((item) => item.name === "Lemon Blueberry Scones")?.menuCategory).toBe("Scones");
  });

  it("filters by the selected tab", () => {
    const items = [
      { menuCategory: "Breads" as const },
      { menuCategory: "Flights & Boxes" as const }
    ];
    expect(filterItemsByTab(items, "All")).toHaveLength(2);
    expect(filterItemsByTab(items, "Flights & Boxes")).toEqual([{ menuCategory: "Flights & Boxes" }]);
  });

  it("assigns rotation badges from item names", () => {
    expect(rotationBadgeForItem("Classic Original Sourdough")).toBe("Bakery Staple");
    expect(rotationBadgeForItem("Scone Flight")).toBe("Bakery Staple");
    expect(rotationBadgeForItem("Pumpkin Cobbler Scones")).toBe("Seasonal Favorite");
    expect(rotationBadgeForItem("Jalapeño Cheddar Sourdough")).toBe("Bi-Weekly Rotation");
    expect(rotationBadgeForItem("Classic Original Sourdough", { typicallyAvailable: true })).toBe("Bakery Staple");
  });

  it("keeps flights out of bread and scone tabs", () => {
    expect(mapMenuCategory("Sourdough Bread Flight", "Bread")).toBe("Flights & Boxes");
    expect(mapMenuCategory("Sourdough Cookie Box: 1 Dozen Ranger", "Cookies")).toBe("Flights & Boxes");
  });
});
