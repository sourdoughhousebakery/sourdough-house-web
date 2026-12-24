import { DEFAULT_BAKE_PHOTO, resolveBakeImage } from "@/lib/catalog/real-photos";
import type { PublicCatalogItem } from "@/lib/catalog/types";
import type { HotplateMenuItem } from "@/lib/hotplate/types";
import { isFlightItem, mapMenuCategory, rotationBadgeForItem, type MenuCategory, type RotationBadge } from "./categories";

export type NextBakeMenuItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  menuCategory: MenuCategory;
  priceLabel: string | null;
  isAvailable: boolean;
  badge: RotationBadge | null;
  isFlight: boolean;
  note?: string;
};

const fallbackImage = DEFAULT_BAKE_PHOTO;

export function fromHotplateItem(item: HotplateMenuItem): NextBakeMenuItem {
  const isFlight = isFlightItem(item.name, item.category);
  return {
    id: item.id,
    name: item.name,
    description: item.description || "Fresh from the Sourdough House Bakery kitchen.",
    image: resolveBakeImage(item.name, item.image || fallbackImage),
    category: item.category,
    menuCategory: mapMenuCategory(item.name, item.category),
    priceLabel: item.price,
    isAvailable: item.isAvailable,
    badge: rotationBadgeForItem(item.name),
    isFlight
  };
}

export function fromCatalogItem(item: PublicCatalogItem): NextBakeMenuItem {
  const isFlight = isFlightItem(item.name, item.category);
  return {
    id: item.id,
    name: item.name,
    description: item.description,
    image: resolveBakeImage(item.name, item.image || fallbackImage, { preferLocal: true }),
    category: item.category,
    menuCategory: mapMenuCategory(item.name, item.category),
    priceLabel: item.showPrice ? item.displayPrice : null,
    isAvailable: true,
    badge: rotationBadgeForItem(item.name, { typicallyAvailable: item.isTypicallyAvailable, note: item.note }),
    isFlight,
    note: item.note
  };
}

export function buildNextBakeMenuItems(options: {
  liveItems: Array<HotplateMenuItem & { image: string }>;
  catalogItems: PublicCatalogItem[];
  live: boolean;
}): NextBakeMenuItem[] {
  if (options.live && options.liveItems.length > 0) {
    return options.liveItems.map(fromHotplateItem);
  }
  return options.catalogItems.map(fromCatalogItem);
}
