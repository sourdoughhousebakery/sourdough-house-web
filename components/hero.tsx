import Image from "next/image";
import { BETWEEN_DROPS_CTA, type BakeDropStatus } from "@/lib/hotplate/bake-status";
import { BakeScheduleStatus } from "./bake-schedule-status";
import { BrandLogoLockup } from "./brand-logo-lockup";
import { ButtonLink } from "./button-link";

type HeroProps = {
  bakeStatus: BakeDropStatus;
  hotplateUrl: string;
};

const statusDot = {
  open: "bg-sage-deep",
  "closing-soon": "bg-rust",
  closed: "bg-gold"
} as const;

export function Hero({ bakeStatus, hotplateUrl }: HeroProps) {
  const ordersOpen = bakeStatus.ordersOpen;

  return (
    <section className="px-5 pb-8 pt-8 md:pb-10 md:pt-10">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[1.5rem] border border-border-warm bg-cream-soft shadow-card lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-center px-6 py-8 md:px-10 md:py-12">
          <div className="mb-6 flex justify-center lg:justify-start">
            <BrandLogoLockup width="clamp(240px, 28vw, 340px)" tone="copper" />
          </div>
          <div className="flex items-start gap-2">
            <span className={`mt-2 size-2.5 shrink-0 rounded-full ${statusDot[bakeStatus.kind]}`} aria-hidden />
            <BakeScheduleStatus status={bakeStatus} fallback={bakeStatus.heroLine} />
          </div>
          <h1 className="mt-4 max-w-xl text-balance font-serif text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.05] text-espresso">
            Small-Batch Sourdough, Baked for Saturday Morning.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-ink-muted md:text-lg">
            Small-batch loaves, flights, and sweet rolls baked fresh from our Double Oak home kitchen.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            {ordersOpen ? (
              <ButtonLink href={hotplateUrl} external>
                Pre-Order Next Bake
              </ButtonLink>
            ) : (
              <ButtonLink href="/#bake-drop-list">{BETWEEN_DROPS_CTA}</ButtonLink>
            )}
            <ButtonLink href="/menu" variant="secondary">
              {ordersOpen ? "See Next Bake's Menu" : "See Typical Menu"}
            </ButtonLink>
          </div>
        </div>
        <div className="relative min-h-[280px] lg:min-h-[520px]">
          <Image
            src="/catalog/real/bread-classic-original.webp"
            alt="Classic original sourdough loaf from Sourdough House Bakery"
            fill
            priority
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-4 bottom-4 hidden overflow-hidden rounded-2xl border border-white/40 shadow-lift sm:block sm:w-[46%]">
            <div className="relative aspect-[4/3]">
              <Image
                src="/catalog/real/orange-cinnamon-rolls-4-pack.webp"
                alt="Orange cinnamon rolls from Sourdough House Bakery"
                fill
                sizes="240px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
