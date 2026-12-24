import { describe, expect, it } from "vitest";
import catalogItems from "@/data/catalog-items.json";
import { bakeCatalogItems, fallbackMenuItems } from "@/content/site-content";
import { isUnsplashImage, resolveBakeImage } from "./real-photos";

describe("real bakery photos", () => {
  it("keeps Unsplash URLs out of catalog and fallback bake images", () => {
    for (const item of [...catalogItems, ...bakeCatalogItems, ...fallbackMenuItems]) {
      expect(isUnsplashImage(item.image)).toBe(false);
    }
  });

  it("replaces Unsplash, empty, and stale preview images with a real local photo", () => {
    expect(resolveBakeImage("Classic Original Sourdough", "https://images.unsplash.com/photo-1509440159596-0249088772ff")).toBe(
      "/catalog/real/bread-classic-original.webp"
    );
    expect(resolveBakeImage("Sourdough Bread Flight", "")).toBe("/catalog/real/sourdough-bread-flight.webp");
    expect(
      resolveBakeImage(
        "Sourdough Bread Flight",
        "https://qsbwtmumqifdhckrndiw.supabase.co/storage/v1/object/public/site-assets/catalog/ai-previews/sourdough-bread-flight.jpg"
      )
    ).toBe("/catalog/real/sourdough-bread-flight.webp");
  });
});
