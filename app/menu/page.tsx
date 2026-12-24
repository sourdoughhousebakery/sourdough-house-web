import type { Metadata } from "next";
import { AdminPreviewAnnouncement } from "@/components/admin-preview-content";
import { MenuRefresh } from "@/components/menu-refresh";
import { NextBakeMenu } from "@/components/next-bake-menu";
import { adminDataSource } from "@/lib/admin-data/source";
import { getDisplayMenu } from "@/lib/hotplate/api";
import { buildNextBakeMenuItems } from "@/lib/menu/next-bake-items";
import { getHotplateUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Next Bake Menu",
  description: "See the next Sourdough House Bakery bake, live prices, and Saturday porch pickup details."
};

export default async function MenuPage() {
  const [menu, catalogItems, hero, announcement, contact, testimonials] = await Promise.all([
    getDisplayMenu(),
    adminDataSource.catalog.listPublic(),
    adminDataSource.hero.get(),
    adminDataSource.announcement.get(),
    adminDataSource.contact.get(),
    adminDataSource.testimonials.list()
  ]);
  const defaultContent = { hero, announcement, contact, testimonials };
  const items = buildNextBakeMenuItems({
    liveItems: menu.displayItems,
    catalogItems,
    live: menu.source === "live"
  });

  return (
    <>
      <MenuRefresh />
      <AdminPreviewAnnouncement defaultContent={defaultContent} />
      <section className="px-5 pb-20 pt-10">
        <div className="mx-auto max-w-6xl">
          {menu.error ? (
            <div className="mb-6 rounded-[16px] border border-border-warm bg-cream-soft p-5 text-sm leading-6 text-ink-muted">
              We couldn’t check the latest menu just now. Browse our bakery favorites below, or check availability directly on{" "}
              <a className="font-bold text-copper" href={getHotplateUrl()} target="_blank" rel="noreferrer">
                Hotplate
              </a>
              .
            </div>
          ) : null}
          <NextBakeMenu items={items} bakeStatus={menu.bakeStatus} orderUrl={menu.orderUrl} />
        </div>
      </section>
    </>
  );
}
