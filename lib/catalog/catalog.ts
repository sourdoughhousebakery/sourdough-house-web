import { bakeCatalogItems } from "@/content/site-content";
import { resolveBakeImage } from "./real-photos";
import type { BakeCatalogItem, PublicCatalogItem } from "./types";

export function getPublicCatalogItems(items: BakeCatalogItem[] = bakeCatalogItems): PublicCatalogItem[] {
  return items
    .filter((item) => item.isActive)
    .map((item) => ({
      ...item,
      image: resolveBakeImage(item.name, item.image, { preferLocal: true }),
      displayPrice: item.showPrice ? item.price : null,
      availabilityLabel: item.isTypicallyAvailable ? "Typically available" : "Not always on sale"
    }));
}

export function getFeaturedCatalogItems(items: BakeCatalogItem[] = bakeCatalogItems, limit = 3): PublicCatalogItem[] {
  return getPublicCatalogItems(items)
    .filter((item) => item.isFeatured)
    .slice(0, limit);
}

export function createCatalogItem(items: BakeCatalogItem[], id = `catalog-${Date.now().toString(36)}`): BakeCatalogItem[] {
  return [
    ...items,
    {
      id,
      name: "New bake",
      description: "Describe this bake so customers understand what makes it special.",
      category: "Bakery",
      image: "/catalog/real/bread-classic-original.webp",
      price: "",
      isActive: true,
      isFeatured: false,
      isTypicallyAvailable: false,
      showPrice: false,
      note: "New item"
    }
  ];
}

export function updateCatalogItem(
  items: BakeCatalogItem[],
  id: string,
  patch: Partial<BakeCatalogItem>
): BakeCatalogItem[] {
  return items.map((item) => (item.id === id ? { ...item, ...patch, id: item.id } : item));
}

export function deleteCatalogItem(items: BakeCatalogItem[], id: string): BakeCatalogItem[] {
  return items.filter((item) => item.id !== id);
}

export function applyCatalogOrder(items: BakeCatalogItem[], ids: string[]): BakeCatalogItem[] {
  const remaining = new Map(items.map((item) => [item.id, item]));
  const ordered: BakeCatalogItem[] = [];
  for (const id of ids) {
    const item = remaining.get(id);
    if (!item) continue;
    ordered.push(item);
    remaining.delete(id);
  }
  return [...ordered, ...remaining.values()];
}

export function validateCatalogOrder(items: BakeCatalogItem[], ids: string[]) {
  const knownIds = new Set(items.map((item) => item.id));
  if (ids.length !== knownIds.size || new Set(ids).size !== ids.length || ids.some((id) => !knownIds.has(id))) {
    throw new Error("The catalog changed. Refresh the page before saving the order.");
  }
}

export function hydrateCatalogItems(
  defaultItems: BakeCatalogItem[],
  persistedItems: PublicCatalogItem[]
): BakeCatalogItem[] {
  const defaultIds = new Set(defaultItems.map((item) => item.id));
  const mergedDefaults = defaultItems.map((defaultItem) => {
    const stored = persistedItems.find((item) => item.id === defaultItem.id);
    return stored ? { ...defaultItem, ...stored } : defaultItem;
  });
  const customItems = persistedItems.filter((item) => !defaultIds.has(item.id));

  return [...mergedDefaults, ...customItems];
}
