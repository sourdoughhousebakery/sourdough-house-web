import { BrandLogoLockup } from "./brand-logo-lockup";

export function HomeBrandMoment() {
  return (
    <section className="px-5 py-10">
      <div className="mx-auto flex max-w-6xl justify-center">
        <BrandLogoLockup width="clamp(220px, 28vw, 360px)" tone="copper" />
      </div>
    </section>
  );
}
