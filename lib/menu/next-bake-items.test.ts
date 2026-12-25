import { describe, expect, it } from "vitest";
import { fromCatalogItem, fromHotplateItem } from "./next-bake-items";

describe("next bake menu items", () => {
  it("keeps live Hotplate prices and sold-out availability", () => {
    const item = fromHotplateItem({
      id: "live-1",
      name: "Classic Original Sourdough",
      price: "$12",
      description: "A staple loaf",
      image: "/catalog/ai-previews/cinnamon-pecan-bread.jpg",
      sold: 8,
      available: 0,
      isAvailable: false,
      category: "Bread",
      source: "hotplate"
    });

    expect(item.priceLabel).toBe("$12");
    expect(item.isAvailable).toBe(false);
    expect(item.menuCategory).toBe("Breads");
  });

  it("respects catalog showPrice", () => {
    const hidden = fromCatalogItem({
      id: "hidden",
      name: "Seasonal Box",
      description: "Ask for pricing",
      category: "Specials",
      image: "/catalog/ai-previews/scone-flight.jpg",
      price: "$24",
      isActive: true,
      isFeatured: false,
      isTypicallyAvailable: false,
      showPrice: false,
      displayPrice: null,
      availabilityLabel: "Not always on sale"
    });

    expect(hidden.priceLabel).toBeNull();
  });
});
