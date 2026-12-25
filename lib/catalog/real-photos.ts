const DEFAULT_BAKE_PHOTO = "/catalog/real/bread-classic-original.webp";

const realPhotosByName: Record<string, string> = {
  "italian herb and cheddar bread": "/catalog/real/bread-italian-herb-cheddar.webp",
  "birthday cake cookies": "/catalog/real/cookies-birthday-cake.webp",
  "lemon blueberry scones": "/catalog/real/scones-lemon-blueberry.webp",
  "cherry pecan scones": "/catalog/real/scones-cherry-pecan.webp",
  "english muffins": "/catalog/real/english-muffins-4.webp",
  "oatmeal cream pies": "/catalog/real/oatmeal-cream-pies-2-pack.webp",
  "triple chocolate chip cookies": "/catalog/real/cookies-triple-chocolate-chip.webp",
  "sourdough snickerdoodle cookie box": "/catalog/real/cookie-box-snickerdoodles-dozen.webp",
  "scone flight": "/catalog/ai-previews/scone-flight.jpg",
  "sourdough bread flight": "/catalog/real/sourdough-bread-flight.webp",
  "cosmic brownie": "/catalog/real/cosmic-brownie.webp",
  "orange cinnamon rolls": "/catalog/real/orange-cinnamon-rolls-4-pack.webp",
  "ranger cookies": "/catalog/real/cookies-ranger.webp",
  "cinnamon bourbon pecan scones": "/catalog/ai-previews/cinnamon-bourbon-pecan-scones.jpg",
  "banana bread scones": "/catalog/real/scones-banana-bread.webp",
  "orange cranberry scones": "/catalog/real/scones-orange-cranberry.webp",
  "pumpkin cobbler scones": "/catalog/real/scones-pumpkin-cobbler.webp",
  "cinnamon pecan bread": "/catalog/ai-previews/cinnamon-pecan-bread.jpg",
  "cherry pecan bread": "/catalog/real/bread-cherry-pecan.webp",
  "chocolate chip croissant bread": "/catalog/real/bread-chocolate-chip-croissant.webp",
  "lemon blueberry bread": "/catalog/real/bread-lemon-blueberry.webp",
  "jalapeño cheddar biscuits": "/catalog/real/jalapeno-cheddar-biscuits.webp",
  "jalapeno cheddar biscuits": "/catalog/real/jalapeno-cheddar-biscuits.webp",
  "snickerdoodle cookies": "/catalog/real/cookies-snickerdoodles.webp",
  "jalapeño cheddar bread": "/catalog/real/bread-jalapeno-cheddar.webp",
  "jalapeno cheddar bread": "/catalog/real/bread-jalapeno-cheddar.webp",
  "classic original sourdough": "/catalog/real/bread-classic-original.webp",
  "country sourdough": "/catalog/real/bread-classic-original.webp",
  "jalapeno cheddar": "/catalog/real/bread-jalapeno-cheddar.webp",
  "sourdough cookies": "/catalog/real/cookies-snickerdoodles.webp",
  "morning muffins": "/catalog/real/english-muffins-4.webp",
  "cinnamon rolls": "/catalog/real/classic-cinnamon-rolls-4-pack.webp",
  "custom orders": "/catalog/real/cookie-box-mixed-2-dozen.webp",
  "blueberry lemon sweet rolls": "/catalog/real/blueberry-lemon-sweet-rolls-2-pack.webp",
  "strawberry sweet rolls": "/catalog/real/strawberry-sweet-rolls-4-pack.webp",
  "cranberry walnut bread": "/catalog/real/bread-cranberry-walnut.webp",
  "cranberry walnut sourdough": "/catalog/real/bread-cranberry-walnut.webp",
  "cinnamon pecan rolls": "/catalog/real/cinnamon-pecan-rolls-4-pack.webp",
  "classic cinnamon rolls": "/catalog/real/classic-cinnamon-rolls-4-pack.webp",
  "jalapeño cheddar sourdough": "/catalog/real/bread-jalapeno-cheddar.webp",
  "italian herb & cheddar sourdough": "/catalog/real/bread-italian-herb-cheddar.webp",
  "cherry pecan sourdough": "/catalog/real/bread-cherry-pecan.webp",
  "english muffins (4-pack)": "/catalog/real/english-muffins-4.webp",
  "snickerdoodles": "/catalog/real/cookies-snickerdoodles.webp",
  "oatmeal cream pies (2-pack)": "/catalog/real/oatmeal-cream-pies-2-pack.webp",
  "sourdough cookie box: 1 dozen ranger": "/catalog/real/cookie-box-ranger-dozen.webp",
  "sourdough cookie box: 1 dozen snickerdoodles": "/catalog/real/cookie-box-snickerdoodles-dozen.webp",
  "sourdough cookie box: 1 dozen triple chocolate chip": "/catalog/real/cookie-box-triple-chocolate-dozen.webp",
  "sourdough cookie box: 2 dozen mixed box": "/catalog/real/cookie-box-mixed-2-dozen.webp"
};

function normalizeName(name: string) {
  return name.trim().toLowerCase();
}

export function isUnsplashImage(src: string) {
  return /images\.unsplash\.com/i.test(src);
}

export function isAiPreviewImage(src: string) {
  return src.includes("/catalog/ai-previews/") || src.includes("/ai-previews/");
}

export function realPhotoForBake(name: string) {
  return realPhotosByName[normalizeName(name)] ?? null;
}

export function resolveBakeImage(name: string, image?: string | null, options: { preferLocal?: boolean } = {}) {
  const current = image?.trim() ?? "";
  const local = realPhotoForBake(name);

  if (options.preferLocal && local) return local;
  if (!current || isUnsplashImage(current)) return local ?? DEFAULT_BAKE_PHOTO;
  if (isAiPreviewImage(current) && local && !isAiPreviewImage(local)) return local;
  return current;
}

export { DEFAULT_BAKE_PHOTO };
