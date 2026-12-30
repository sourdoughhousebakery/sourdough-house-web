import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  buildBakeDropUnsubscribeUrl,
  getBakeDropSiteUrl,
  signBakeDropUnsubscribeToken,
  verifyBakeDropUnsubscribeToken
} from "./unsubscribe";

const originalEnv = { ...process.env };

describe("bake drop unsubscribe tokens", () => {
  beforeEach(() => {
    process.env.RESEND_API_KEY = "re_test_secret";
    process.env.NEXT_PUBLIC_SITE_URL = "https://www.sourdoughhousebakery.com";
    delete process.env.SUPABASE_SECRET_KEY;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("falls back to the public bakery origin", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    expect(getBakeDropSiteUrl()).toBe("https://www.sourdoughhousebakery.com");
  });

  it("signs and verifies a normalized email with HMAC-SHA256", () => {
    const token = signBakeDropUnsubscribeToken("  Melinda@Example.COM ");
    expect(token).toHaveLength(64);
    expect(verifyBakeDropUnsubscribeToken("melinda@example.com", token)).toBe(true);
    expect(verifyBakeDropUnsubscribeToken("melinda@example.com", "0".repeat(64))).toBe(false);
    expect(verifyBakeDropUnsubscribeToken("melinda@example.com", "")).toBe(false);
  });

  it("builds a signed unsubscribe URL", () => {
    const url = buildBakeDropUnsubscribeUrl("Ray@Example.com");
    expect(url.startsWith("https://www.sourdoughhousebakery.com/api/bake-drop-unsubscribe?")).toBe(true);
    expect(url).toContain("email=ray%40example.com");
    expect(url).toContain(`token=${signBakeDropUnsubscribeToken("ray@example.com")}`);
  });
});
