export const MENU_TABS = ["All", "Breads", "Sweet Rolls", "Scones", "Cookies & Brownies", "Flights & Boxes"] as const;

export type MenuTab = (typeof MENU_TABS)[number];
export type MenuCategory = Exclude<MenuTab, "All">;

export type RotationBadge = "Bakery Staple" | "Bi-Weekly Rotation" | "Seasonal Favorite";

function normalize(value: string) {
  return value.trim().toLowerCase();
}

export function isFlightItem(name: string, category = "") {
  const haystack = `${normalize(name)} ${normalize(category)}`;
  return /\bflight\b/.test(haystack) || /\bcookie box\b/.test(haystack);
}

export function mapMenuCategory(name: string, category = ""): MenuCategory {
  const itemName = normalize(name);
  const itemCategory = normalize(category);

  if (isFlightItem(name, category)) return "Flights & Boxes";
  if (itemCategory.includes("scone") || itemName.includes("scone")) return "Scones";
  if (
    itemCategory.includes("cookie") ||
    itemCategory.includes("brownie") ||
    itemCategory === "sweets" ||
    itemName.includes("cookie") ||
    itemName.includes("brownie") ||
    itemName.includes("cream pie")
  ) {
    return "Cookies & Brownies";
  }
  if (
    itemName.includes("cinnamon roll") ||
    itemName.includes("sweet roll") ||
    (itemName.includes("roll") && !itemName.includes("sourdough"))
  ) {
    return "Sweet Rolls";
  }
  if (itemCategory === "breakfast" && (itemName.includes("roll") || itemName.includes("cinnamon"))) {
    return "Sweet Rolls";
  }
  return "Breads";
}

export function rotationBadgeForItem(name: string, options: { typicallyAvailable?: boolean; note?: string } = {}): RotationBadge {
  const itemName = normalize(name);
  const note = normalize(options.note ?? "");

  if (note.includes("seasonal") || itemName.includes("pumpkin") || itemName.includes("seasonal")) {
    return "Seasonal Favorite";
  }
  if (
    options.typicallyAvailable ||
    itemName.includes("classic original") ||
    itemName.includes("scone flight") ||
    itemName.includes("country sourdough")
  ) {
    return "Bakery Staple";
  }
  if (itemName.includes("cinnamon roll")) return "Seasonal Favorite";
  return "Bi-Weekly Rotation";
}

export function filterItemsByTab<T extends { menuCategory: MenuCategory }>(items: T[], tab: MenuTab) {
  if (tab === "All") return items;
  return items.filter((item) => item.menuCategory === tab);
}
