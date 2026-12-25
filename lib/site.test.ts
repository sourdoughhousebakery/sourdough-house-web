import { describe, expect, it } from "vitest";
import { getContactLinks, getSocialLinks, normalizeSocialHref, siteConfig } from "./site";

describe("getSocialLinks", () => {
  it("uses the bakery profile URLs by default", () => {
    expect(getSocialLinks(siteConfig)).toEqual([
      { label: "Instagram", href: "https://www.instagram.com/sourdoughhousebakery2026" },
      { label: "Facebook", href: "https://www.facebook.com/share/1GU1HmScfg/" },
      { label: "TikTok", href: "https://www.tiktok.com/@sourdoughhousebakery" }
    ]);
  });

  it("omits placeholder platform URLs", () => {
    expect(
      getSocialLinks({
        ...siteConfig,
        instagramUrl: "https://www.instagram.com/",
        facebookUrl: "https://www.facebook.com/",
        tiktokUrl: "https://www.tiktok.com/"
      }).map((link) => link.label)
    ).toEqual([]);
  });

  it("keeps configured profile URLs", () => {
    expect(
      getSocialLinks({
        ...siteConfig,
        instagramUrl: "https://www.instagram.com/sourdoughhouse/",
        facebookUrl: "https://www.facebook.com/",
        tiktokUrl: "https://www.tiktok.com/"
      })
    ).toEqual([{ label: "Instagram", href: "https://www.instagram.com/sourdoughhouse" }]);
  });

  it("normalizes social URLs for app-friendly universal links", () => {
    expect(
      getSocialLinks({
        ...siteConfig,
        instagramUrl: "instagram.com/sourdoughhouse",
        facebookUrl: "https://facebook.com/sourdoughhouse/",
        tiktokUrl: "https://www.tiktok.com/sourdoughhouse"
      })
    ).toEqual([
      { label: "Instagram", href: "https://www.instagram.com/sourdoughhouse" },
      { label: "Facebook", href: "https://www.facebook.com/sourdoughhouse" },
      { label: "TikTok", href: "https://www.tiktok.com/@sourdoughhouse" }
    ]);
  });

  it("keeps Facebook profile ids and strips only tracking params", () => {
    expect(normalizeSocialHref("Facebook", "https://www.facebook.com/share/1GU1HmScfg/")).toBe(
      "https://www.facebook.com/share/1GU1HmScfg/"
    );
    expect(normalizeSocialHref("TikTok", "https://www.tiktok.com/@sourdoughhousebakery")).toBe(
      "https://www.tiktok.com/@sourdoughhousebakery"
    );
    expect(
      normalizeSocialHref(
        "Facebook",
        "https://www.facebook.com/profile.php?id=123456789&mibextid=abc&fbclid=xyz&utm_source=share"
      )
    ).toBe("https://www.facebook.com/profile.php?id=123456789");
  });
});

describe("getContactLinks", () => {
  it("always includes email when configured", () => {
    expect(getContactLinks(siteConfig)).toContainEqual({
      label: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      kind: "email"
    });
  });
});
