import Image from "next/image";
import Link from "next/link";
import { navItems } from "@/content/site-content";
import { adminDataSource } from "@/lib/admin-data/source";
import { BETWEEN_DROPS_CTA } from "@/lib/hotplate/bake-status";
import { getHotplateUrl, siteConfig } from "@/lib/site";
import { AdminPreviewContactIconLinks } from "./admin-preview-content";

export async function SiteFooter({ ordersOpen }: { ordersOpen: boolean }) {
  const [hero, announcement, contact, testimonials] = await Promise.all([
    adminDataSource.hero.get(),
    adminDataSource.announcement.get(),
    adminDataSource.contact.get(),
    adminDataSource.testimonials.list()
  ]);
  const defaultContent = { hero, announcement, contact, testimonials };
  const instagramHref = contact.instagramUrl.trim() || "https://www.instagram.com/sourdoughhousebakery2026/";

  return (
    <footer className="border-t border-border-warm bg-cream px-5 pb-28 pt-10 md:pb-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="inline-flex items-center gap-2 text-sm text-espresso">
            <Image src="/brand/double-oak-trees.svg" alt="" width={32} height={24} className="h-6 w-auto" />
            <span>Double Oak, Texas · Sourdough House Bakery</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-ink-muted">
            {ordersOpen ? (
              <a href={getHotplateUrl()} target="_blank" rel="noreferrer" className="hover:text-copper">
                Pre-Order on Hotplate
              </a>
            ) : (
              <Link href="/#bake-drop-list" className="hover:text-copper">
                {BETWEEN_DROPS_CTA}
              </Link>
            )}
            <a href="https://shop.sourdoughhousebakery.com/" target="_blank" rel="noreferrer" className="hover:text-copper">
              Merch Shop
            </a>
            <a href={instagramHref} target="_blank" rel="noreferrer" className="hover:text-copper">
              @sourdoughhousebakery
            </a>
            <Link href="/contact" className="hover:text-copper">
              Contact
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-border-warm pt-8 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-serif text-xl text-espresso">{siteConfig.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-ink-muted">
              Small-batch loaves, flights, and sweet rolls from our Double Oak home kitchen.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.14em] text-copper">Explore</h2>
            <div className="mt-4 grid gap-2">
              {navItems.map((item) =>
                item.href.startsWith("http") ? (
                  <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className="text-sm font-semibold text-ink-muted hover:text-copper">
                    {item.label}
                  </a>
                ) : (
                  <Link key={item.href} href={item.href} className="text-sm font-semibold text-ink-muted hover:text-copper">
                    {item.label}
                  </Link>
                )
              )}
              <Link href="/order" className="text-sm font-semibold text-ink-muted hover:text-copper">
                How ordering works
              </Link>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.14em] text-copper">Contact</h2>
            <div className="mt-4 flex gap-3">
              <AdminPreviewContactIconLinks defaultContent={defaultContent} />
            </div>
            <p className="mt-4 text-sm leading-6 text-ink-muted">{contact.pickupArea}. Pickup details are confirmed on Hotplate.</p>
            <p className="mt-5 text-xs text-ink-muted">
              © {new Date().getFullYear()} {siteConfig.name}. Baked in small batches.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
