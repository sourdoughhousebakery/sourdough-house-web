"use client";

import { Bell, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BETWEEN_DROPS_CTA } from "@/lib/hotplate/bake-status";

type StickyOrderProps = {
  hotplateUrl: string;
  ordersOpen: boolean;
};

export function StickyOrder({ hotplateUrl, ordersOpen }: StickyOrderProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const className =
    "mx-auto flex max-w-md items-center justify-center gap-2 rounded-full bg-rust px-5 py-3 text-sm font-black text-white";

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 border-t border-border-warm bg-cream/95 px-4 py-3 shadow-[0_-14px_40px_rgba(54,36,25,0.12)] backdrop-blur-xl transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      inert={!visible}
      aria-hidden={!visible}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      {ordersOpen ? (
        <a href={hotplateUrl} target="_blank" rel="noreferrer" className={className}>
          <ShoppingBag aria-hidden size={18} />
          Pre-Order Next Bake
        </a>
      ) : (
        <Link href="/#bake-drop-list" className={className}>
          <Bell aria-hidden size={18} />
          {BETWEEN_DROPS_CTA}
        </Link>
      )}
    </div>
  );
}
