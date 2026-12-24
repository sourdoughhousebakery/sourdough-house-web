"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { navItems } from "@/content/site-content";
import { BETWEEN_DROPS_CTA } from "@/lib/hotplate/bake-status";
import { siteConfig } from "@/lib/site";
import { ButtonLink } from "./button-link";

type SiteHeaderProps = {
  hotplateUrl: string;
  ordersOpen: boolean;
};

export function SiteHeader({ hotplateUrl, ordersOpen }: SiteHeaderProps) {
  const ctaHref = ordersOpen ? hotplateUrl : "/#bake-drop-list";
  const ctaLabel = ordersOpen ? "Pre-Order Next Bake" : BETWEEN_DROPS_CTA;
  const ctaExternal = ordersOpen;
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="sticky top-0 z-50 border-b border-border-warm/80 bg-cream/95 backdrop-blur-xl"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          setIsOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <nav aria-label="Primary navigation" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link
          href="/"
          className="whitespace-nowrap font-serif text-[1.25rem] leading-none text-espresso sm:text-[1.375rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust"
          onClick={() => setIsOpen(false)}
        >
          {siteConfig.name}
        </Link>

        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navItems.map((item) => {
            const external = item.href.startsWith("http");
            const current = !external && pathname === item.href;
            const className = `whitespace-nowrap text-sm font-semibold transition hover:text-copper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rust ${
              current ? "text-copper" : "text-espresso"
            }`;

            if (external) {
              return (
                <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className={className}>
                  {item.label}
                </a>
              );
            }

            return (
              <Link key={item.href} href={item.href} aria-current={current ? "page" : undefined} className={className}>
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:block">
          <ButtonLink href={ctaHref} external={ctaExternal} className="min-h-10 whitespace-nowrap px-4">
            {ctaLabel}
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-border-warm bg-cream-soft text-espresso lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          ref={menuButton}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X aria-hidden size={20} /> : <Menu aria-hidden size={20} />}
        </button>
      </nav>

      {isOpen ? (
        <div id="mobile-menu" className="mx-auto grid max-w-6xl gap-2 border-t border-border-warm px-5 py-3 lg:hidden">
          {navItems.map((item) => {
            const external = item.href.startsWith("http");
            const className = "rounded-2xl px-4 py-3 text-sm font-semibold text-espresso hover:bg-cream-soft";
            if (external) {
              return (
                <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className={className} onClick={() => setIsOpen(false)}>
                  {item.label}
                </a>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={className}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <ButtonLink href={ctaHref} external={ctaExternal} className="w-full" onClick={() => setIsOpen(false)}>
            {ctaLabel}
          </ButtonLink>
        </div>
      ) : null}
    </header>
  );
}
