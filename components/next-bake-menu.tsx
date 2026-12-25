"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { BakeScheduleStatus } from "@/components/bake-schedule-status";
import { ButtonLink } from "@/components/button-link";
import { MenuItemDetailModal, type MenuItemDetail } from "@/components/menu-item-detail-modal";
import { shouldUnoptimizeImage } from "@/lib/images";
import { BAKE_DROP_LIST_HREF, BETWEEN_DROPS_CTA, isBakeDropLive, type BakeDropStatus } from "@/lib/hotplate/bake-status";
import { MENU_TABS, filterItemsByTab, type MenuTab } from "@/lib/menu/categories";
import type { NextBakeMenuItem } from "@/lib/menu/next-bake-items";

const badgeClass = {
  "Bakery Staple": "badge-staple",
  "Bi-Weekly Rotation": "badge-rotation",
  "Seasonal Favorite": "badge-seasonal"
} as const;

function Badge({ item }: { item: NextBakeMenuItem }) {
  if (!item.isAvailable) {
    return <span className="inline-flex w-fit self-start rounded-full px-2.5 py-1 text-xs font-bold badge-soldout">Sold Out</span>;
  }
  if (!item.badge) return null;
  return (
    <span className={`inline-flex w-fit self-start rounded-full px-2.5 py-1 text-xs font-bold ${badgeClass[item.badge]}`}>
      {item.badge}
    </span>
  );
}

function cardCopy(item: NextBakeMenuItem) {
  const note = item.note?.trim() ?? "";
  if (!note) return { description: item.description, packLine: null };

  const description = item.description.includes(note)
    ? item.description.replace(note, "").replace(/\s+/g, " ").trim()
    : item.description;

  return {
    description: description || item.description,
    packLine: note
  };
}

function toDetail(item: NextBakeMenuItem, orderUrl: string, isDropLive: boolean): MenuItemDetail {
  if (!isDropLive) {
    return {
      id: item.id,
      name: item.name,
      category: item.menuCategory,
      description: item.description,
      image: item.image,
      imageAlt: `${item.name} from Sourdough House Bakery`,
      priceLabel: item.priceLabel ?? "Price confirmed on drop day",
      statusLabel: item.badge ?? undefined,
      note: item.isFlight ? "Pick your flavors at checkout when the next drop opens" : item.note,
      actionHref: BAKE_DROP_LIST_HREF,
      actionLabel: BETWEEN_DROPS_CTA,
      actionExternal: false
    };
  }

  return {
    id: item.id,
    name: item.name,
    category: item.menuCategory,
    description: item.description,
    image: item.image,
    imageAlt: `${item.name} from Sourdough House Bakery`,
    priceLabel: item.isAvailable ? item.priceLabel ?? "Price confirmed at checkout" : "Sold Out",
    statusLabel: item.isAvailable ? item.badge ?? undefined : "Sold Out",
    note: item.isFlight ? "Pick your flavors at checkout" : item.note,
    actionHref: orderUrl,
    actionLabel: item.isAvailable ? "Pre-Order" : "Sold Out for This Bake",
    actionExternal: true
  };
}

export function NextBakeMenu({
  items,
  bakeStatus,
  orderUrl
}: {
  items: NextBakeMenuItem[];
  bakeStatus: BakeDropStatus;
  orderUrl: string;
}) {
  const [tab, setTab] = useState<MenuTab>("All");
  const [selected, setSelected] = useState<MenuItemDetail | null>(null);
  const isDropLive = isBakeDropLive(bakeStatus);
  const visible = useMemo(() => filterItemsByTab(items, tab), [items, tab]);
  const flights = visible.filter((item) => item.isFlight);
  const showFlights = (tab === "All" || tab === "Flights & Boxes") && flights.length > 0;
  const gridItems = showFlights ? visible.filter((item) => !item.isFlight) : visible;

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-5xl leading-none text-espresso md:text-6xl">Next Bake Menu</h1>
        <div className="mt-3">
          <BakeScheduleStatus status={bakeStatus} fallback={bakeStatus.menuLine} showLiveDot={isDropLive} />
        </div>
        {!isDropLive ? (
          <p className="mt-4 rounded-[16px] border border-border-warm bg-cream-soft px-4 py-3 text-sm leading-6 text-ink-muted">
            Pre-orders aren&apos;t open yet —{" "}
            <Link href={BAKE_DROP_LIST_HREF} className="whitespace-nowrap font-semibold text-copper underline underline-offset-4">
              {BETWEEN_DROPS_CTA}
            </Link>
            .
          </p>
        ) : null}
      </div>

      <div role="tablist" aria-label="Filter menu by category" className="mb-6 flex flex-wrap gap-2">
        {MENU_TABS.map((option) => {
          const active = tab === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(option)}
              className={`min-h-11 rounded-full px-4 text-sm font-bold transition ${
                active
                  ? "bg-espresso text-cream"
                  : "border border-border-warm bg-cream-soft text-espresso hover:border-copper"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {showFlights ? (
        <div className="mb-8">
          <p className="mb-4 font-hand text-2xl text-copper">Made for sharing & gifting</p>
          <div className="grid gap-4 lg:grid-cols-2">
            {flights.map((item) => (
              <article
                key={item.id}
                className={`grid overflow-hidden rounded-[16px] border border-border-warm bg-cream-soft shadow-card md:grid-cols-[0.9fr_1.1fr] ${
                  !item.isAvailable ? "opacity-90" : ""
                }`}
              >
                <button
                  type="button"
                  className="relative min-h-[180px] text-left"
                  onClick={() => setSelected(toDetail(item, orderUrl, isDropLive))}
                  aria-label={`View details for ${item.name}`}
                >
                  <Image
                    src={item.image}
                    alt={`${item.name} from Sourdough House Bakery`}
                    fill
                    sizes="(min-width: 1024px) 28vw, 100vw"
                    unoptimized={shouldUnoptimizeImage(item.image)}
                    className={`object-cover ${!item.isAvailable ? "opacity-65 grayscale-[25%]" : ""}`}
                  />
                </button>
                <div className="flex flex-col gap-3 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-serif text-3xl leading-tight text-espresso">{item.name}</h2>
                    {item.priceLabel ? (
                      <p className={`shrink-0 text-lg font-bold tabular-nums ${item.isAvailable ? "text-espresso" : "text-ink-muted"}`}>
                        {item.priceLabel}
                      </p>
                    ) : null}
                  </div>
                  <Badge item={item} />
                  <p className="text-sm leading-6 text-ink-muted">
                    {isDropLive ? "Pick your flavors at checkout" : item.description}
                  </p>
                  {isDropLive ? (
                    item.isAvailable ? (
                      <ButtonLink href={orderUrl} external className="mt-auto self-start">
                        Pre-Order
                      </ButtonLink>
                    ) : (
                      <span className="mt-auto inline-flex min-h-11 items-center text-sm font-bold text-ink-muted">Sold Out for This Bake</span>
                    )
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      <div className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {gridItems.map((item) => {
          const copy = cardCopy(item);
          return (
          <article
            key={item.id}
            className="flex h-full flex-col overflow-hidden rounded-[16px] border border-border-warm bg-cream-soft shadow-card"
          >
            <button
              type="button"
              className="relative aspect-[4/3] overflow-hidden text-left"
              onClick={() => setSelected(toDetail(item, orderUrl, isDropLive))}
              aria-label={`View details for ${item.name}`}
            >
              <Image
                src={item.image}
                alt={`${item.name} from Sourdough House Bakery`}
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                unoptimized={shouldUnoptimizeImage(item.image)}
                className={`rounded-[12px] object-cover ${!item.isAvailable ? "opacity-65 grayscale-[25%]" : ""}`}
              />
            </button>
            <div className="flex flex-1 flex-col gap-3 p-4">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-serif text-2xl leading-tight text-espresso">{item.name}</h2>
                {item.priceLabel ? (
                  <p className={`shrink-0 font-bold tabular-nums ${item.isAvailable ? "text-espresso" : "text-ink-muted"}`}>{item.priceLabel}</p>
                ) : null}
              </div>
              <Badge item={item} />
              <p className="text-sm leading-6 text-ink-muted">{copy.description}</p>
              <div className="mt-auto flex flex-col gap-3 pt-2">
                {copy.packLine ? (
                  <p className="text-sm font-semibold leading-6 text-espresso">{copy.packLine}</p>
                ) : null}
                {isDropLive ? (
                  item.isAvailable ? (
                    <ButtonLink href={orderUrl} external className="self-start min-h-10 px-4">
                      Pre-Order
                    </ButtonLink>
                  ) : (
                    <span className="text-sm font-bold text-ink-muted">Sold Out for This Bake</span>
                  )
                ) : null}
              </div>
            </div>
          </article>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="mt-8 text-sm font-semibold text-ink-muted">No bakes in this category for the next drop.</p>
      ) : null}

      <MenuItemDetailModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
