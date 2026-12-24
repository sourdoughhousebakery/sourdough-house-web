"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { PublicCatalogItem } from "@/lib/catalog/types";
import { shouldUnoptimizeImage } from "@/lib/images";
import { MenuItemDetailModal, type MenuItemDetail } from "./menu-item-detail-modal";

type CatalogGridProps = {
  items: PublicCatalogItem[];
  showCategoryFilter?: boolean;
};

export function CatalogGrid({ items, showCategoryFilter = false }: CatalogGridProps) {
  const [selectedItem, setSelectedItem] = useState<MenuItemDetail | null>(null);

  const [category, setCategory] = useState("");
  const categories = Array.from(new Set(items.map((item) => item.category).filter(Boolean)))
    .sort((first, second) => first.localeCompare(second));
  const activeCategory = showCategoryFilter && categories.includes(category) ? category : "";
  const filteredItems = activeCategory ? items.filter((item) => item.category === activeCategory) : items;

  return (
    <>
      {showCategoryFilter && categories.length > 1 && (
        <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          {categories.length <= 6 ? (
            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
              {["", ...categories].map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={activeCategory === option}
                  onClick={() => setCategory(option)}
                  className="min-h-11 rounded-full border border-espresso/20 bg-white px-4 text-sm font-bold text-espresso hover:border-rust focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust aria-pressed:border-espresso aria-pressed:bg-espresso aria-pressed:text-cream"
                >
                  {option || "All categories"}
                </button>
              ))}
            </div>
          ) : (
            <label className="flex max-w-full flex-wrap items-center gap-2 text-sm font-bold text-espresso">
              Category
              <span className="relative min-w-0 max-w-full">
                <select
                  value={activeCategory}
                  onChange={(event) => setCategory(event.target.value)}
                  className="min-h-11 max-w-full appearance-none rounded-xl border border-espresso/20 bg-white pr-10 pl-3 text-sm text-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust"
                >
                  <option value="">All categories</option>
                  {categories.map((option) => <option key={option}>{option}</option>)}
                </select>
                <ChevronDown aria-hidden size={16} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2" />
              </span>
            </label>
          )}
          <p role="status" className="text-sm font-semibold text-espresso/65">
            {filteredItems.length} {filteredItems.length === 1 ? "item" : "items"}
          </p>
        </div>
      )}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => {
          const imageAlt = `${item.name} from Sourdough House Bakery`;

          return (
            <article
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() =>
                setSelectedItem({
                  id: item.id,
                  name: item.name,
                  category: item.category,
                  description: item.description,
                  image: item.image,
                  imageAlt,
                  priceLabel: item.displayPrice ?? "Price varies by drop",
                  statusLabel: item.availabilityLabel,
                  note: item.note
                })
              }
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  event.currentTarget.click();
                }
              }}
              className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[1.5rem] border border-espresso/10 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gold/10">
                <Image
                  src={item.image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  unoptimized={shouldUnoptimizeImage(item.image)}
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream px-3 py-1 text-xs font-black text-rust shadow-soft">
                  {item.availabilityLabel}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-5">
                <div className="grid gap-4">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.14em] text-sage">{item.category}</p>
                    <h2 className="mt-2 font-serif text-2xl leading-tight text-espresso">{item.name}</h2>
                  </div>
                  <p className="line-clamp-3 text-sm leading-6 text-espresso/66">{item.description}</p>
                  <p className="min-h-4 text-xs font-bold uppercase tracking-[0.1em] text-rust">{item.note ?? ""}</p>
                </div>
                <div className="mt-auto flex items-center justify-between gap-4 pt-1">
                  <span className="text-lg font-bold tabular-nums text-espresso">
                    {item.displayPrice ?? "Price varies by drop"}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <MenuItemDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}
