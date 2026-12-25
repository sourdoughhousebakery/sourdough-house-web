import { describe, expect, it } from "vitest";
import adminContentDefaults from "@/data/admin-content.json";
import catalogItemDefaults from "@/data/catalog-items.json";
import type { BakeCatalogItem } from "@/lib/catalog/types";
import {
  catalogItemFromRow,
  catalogItemToRow,
  contactFromSiteContent,
  mergeCatalogItemsWithBundled,
  testimonialFromRow,
  testimonialToRow
} from "./supabase";

describe("SupabaseAdminDataSource row mapping", () => {
  it("maps catalog rows to editable catalog items", () => {
    expect(
      catalogItemFromRow({
        id: "country",
        name: "Country Sourdough",
        description: "Classic loaf",
        category: "Bread",
        image: "https://example.com/country.jpg",
        price: "$10",
        note: "Core bake",
        is_active: true,
        is_featured: true,
        is_typically_available: false,
        show_price: false,
        sort_order: 2
      })
    ).toMatchObject({
      id: "country",
      name: "Country Sourdough",
      isActive: true,
      isFeatured: true,
      isTypicallyAvailable: false,
      showPrice: false
    });
  });

  it("maps catalog item patches to snake_case rows", () => {
    expect(catalogItemToRow({ isActive: false, isFeatured: true, showPrice: false })).toEqual({
      is_active: false,
      is_featured: true,
      show_price: false
    });
  });

  it("maps testimonial rows and patches", () => {
    const row = {
      id: "testimonial-1",
      quote: "Loved it.",
      name: "Customer",
      source: "Email",
      is_active: true,
      sort_order: 1
    };

    expect(testimonialFromRow(row)).toEqual({
      id: "testimonial-1",
      quote: "Loved it.",
      name: "Customer",
      source: "Email",
      isActive: true
    });
    expect(testimonialToRow({ isActive: false, source: "Pickup note" })).toEqual({
      is_active: false,
      source: "Pickup note"
    });
  });
});

describe("contactFromSiteContent", () => {
  it("falls back to admin-content.json defaults when Supabase social URLs or email are blank", () => {
    const contact = contactFromSiteContent({
      email: "  ",
      instagramUrl: "",
      facebookUrl: "   ",
      tiktokUrl: "",
      pickupArea: "Porch pickup"
    });

    expect(contact.email).toBe(adminContentDefaults.contact.email);
    expect(contact.instagramUrl).toBe(adminContentDefaults.contact.instagramUrl);
    expect(contact.facebookUrl).toBe(adminContentDefaults.contact.facebookUrl);
    expect(contact.tiktokUrl).toBe(adminContentDefaults.contact.tiktokUrl);
    expect(contact.facebookUrl).toBe("https://www.facebook.com/share/1GU1HmScfg/");
    expect(contact.tiktokUrl).toBe("https://www.tiktok.com/@sourdoughhousebakery");
    expect(contact.pickupArea).toBe("Porch pickup");
  });

  it("keeps non-blank Supabase social URLs over admin-content.json defaults", () => {
    const contact = contactFromSiteContent({
      email: "orders@example.com",
      instagramUrl: "https://www.instagram.com/custom-bakery/",
      facebookUrl: "https://www.facebook.com/custom-bakery",
      tiktokUrl: "https://www.tiktok.com/@custombakery"
    });

    expect(contact.email).toBe("orders@example.com");
    expect(contact.instagramUrl).toBe("https://www.instagram.com/custom-bakery/");
    expect(contact.facebookUrl).toBe("https://www.facebook.com/custom-bakery");
    expect(contact.tiktokUrl).toBe("https://www.tiktok.com/@custombakery");
  });
});

const bundledCatalogItems = catalogItemDefaults as BakeCatalogItem[];

function catalogItem(overrides: Partial<BakeCatalogItem> & Pick<BakeCatalogItem, "id" | "name">): BakeCatalogItem {
  return {
    description: "Classic loaf",
    category: "Bread",
    image: "/catalog/real/bread-classic-original.webp",
    price: "$12",
    isActive: true,
    isFeatured: false,
    isTypicallyAvailable: true,
    showPrice: true,
    ...overrides
  };
}

describe("mergeCatalogItemsWithBundled", () => {
  it("adds bundled catalog items that are missing from Supabase without duplicating matches", () => {
    const classic = bundledCatalogItems.find((item) => item.id === "classic-original-sourdough");
    const strawberry = bundledCatalogItems.find((item) => item.id === "strawberry-sweet-rolls");
    const blueberry = bundledCatalogItems.find((item) => item.id === "blueberry-lemon-sweet-rolls");
    expect(classic).toBeDefined();
    expect(strawberry).toBeDefined();
    expect(blueberry).toBeDefined();

    const merged = mergeCatalogItemsWithBundled(
      [
        catalogItem({
          id: "classic-original-sourdough",
          name: "Classic Original Sourdough",
          description: "Admin-edited loaf description"
        }),
        catalogItem({
          id: "legacy-strawberry",
          name: "  strawberry sweet rolls  ",
          description: "Existing strawberry listing"
        })
      ],
      bundledCatalogItems
    );

    expect(merged.map((item) => item.id)).toContain("blueberry-lemon-sweet-rolls");
    expect(merged.filter((item) => item.name.trim().toLowerCase() === "strawberry sweet rolls")).toHaveLength(1);
    expect(merged.filter((item) => item.id === "strawberry-sweet-rolls")).toHaveLength(0);
    expect(merged.find((item) => item.id === "classic-original-sourdough")?.description).toBe("Admin-edited loaf description");
    expect(new Set(merged.map((item) => item.id)).size).toBe(merged.length);
  });

  it("falls back Unsplash or blank images and empty pack options while keeping intentional Supabase edits", () => {
    const cinnamon = bundledCatalogItems.find((item) => item.id === "classic-cinnamon-rolls");
    expect(cinnamon?.image).toBe("/catalog/real/classic-cinnamon-rolls-4-pack.webp");
    expect(cinnamon?.note).toBe("Single $5 · 2-pack $8 · 4-pack $18");

    const merged = mergeCatalogItemsWithBundled(
      [
        catalogItem({
          id: "classic-cinnamon-rolls",
          name: "Classic Cinnamon Rolls",
          description: "Admin kept this description",
          image: "https://images.unsplash.com/photo-1509440159596-0249088772ff",
          price: "$6–$20",
          note: "   ",
          isFeatured: true
        }),
        catalogItem({
          id: "custom-upload",
          name: "Classic Original Sourdough",
          description: "Uses a custom uploaded photo",
          image: "https://cdn.example.com/custom-loaf.webp",
          note: "Weekend only",
          price: "$14"
        })
      ],
      bundledCatalogItems
    );

    expect(merged.find((item) => item.id === "classic-cinnamon-rolls")).toMatchObject({
      description: "Admin kept this description",
      image: "/catalog/real/classic-cinnamon-rolls-4-pack.webp",
      price: "$6–$20",
      note: "Single $5 · 2-pack $8 · 4-pack $18",
      isFeatured: true
    });
    expect(merged.find((item) => item.id === "custom-upload")).toMatchObject({
      description: "Uses a custom uploaded photo",
      image: "https://cdn.example.com/custom-loaf.webp",
      note: "Weekend only",
      price: "$14"
    });
  });
});
