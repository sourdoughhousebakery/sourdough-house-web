import { siteConfig } from "@/lib/site";

type BrandLogoLockupProps = {
  orientation?: "horizontal" | "vertical";
  width?: number | string;
  color?: string;
  tone?: "copper" | "espresso";
  className?: string;
};

function toCssWidth(width: number | string) {
  return typeof width === "number" ? `${width}px` : width;
}

export function BrandLogoLockup({
  width = 220,
  tone = "copper",
  className = ""
}: BrandLogoLockupProps) {
  const webp = `/brand/logo-sourdough-house-bakery-${tone}.webp`;
  const png = `/brand/logo-sourdough-house-bakery-${tone}.png`;

  return (
    <picture className={className}>
      <source srcSet={webp} type="image/webp" />
      {/* Official USPTO lockup: WebP with PNG fallback, no CSS mask or scale transforms. */}
      <img
        src={png}
        alt={siteConfig.name}
        width={688}
        height={547}
        className="h-auto"
        style={{ width: toCssWidth(width), maxWidth: "100%" }}
      />
    </picture>
  );
}
