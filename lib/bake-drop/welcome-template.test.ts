import { describe, expect, it } from "vitest";
import {
  WELCOME_EMAIL_PREVIEW,
  WELCOME_EMAIL_SUBJECT,
  renderBakeDropWelcomeEmail
} from "./welcome-template";

const unsubscribeUrl = "https://www.sourdoughhousebakery.com/api/bake-drop-unsubscribe?email=melinda%40example.com&token=abc123";

describe("renderBakeDropWelcomeEmail", () => {
  const { html, text } = renderBakeDropWelcomeEmail(unsubscribeUrl);

  it("includes the approved subject, preview, and welcome copy", () => {
    expect(WELCOME_EMAIL_SUBJECT).toBe("Welcome to the Sourdough House Bakery Bake Drop List 🥖");
    expect(html).toContain(WELCOME_EMAIL_PREVIEW);
    expect(html).toContain("Hi neighbor,");
    expect(html).toContain(
      "Thanks for joining the Bake Drop List! We're Mindy and Ray, baking small-batch sourdough loaves, sweet rolls, scones, cookies, and brownies right from our Double Oak home kitchen."
    );
    expect(html).toContain("WHAT TO EXPECT");
    expect(html).toContain("Bi-weekly bake drops: We bake every other Saturday for morning porch pickup in Double Oak.");
    expect(html).toContain("Early heads-up: We'll email you when pre-orders open and send a quick reminder before the menu closes.");
    expect(html).toContain("Want text alerts too? You can join our SMS drop reminders anytime on Hotplate at");
    expect(html).toContain("Browse the Full Menu →");
    expect(html).toContain("See you on the porch soon,");
    expect(html).toContain("Mindy &amp; Ray");
    expect(html).toContain("Sourdough House Bakery · Double Oak, TX");
    expect(html).toContain("Baked with a little magic.");
    expect(html).toContain("You're receiving this because you signed up at");
    expect(html).toContain("Unsubscribe anytime");
  });

  it("uses Elena's table-based branded layout with inline CSS only", () => {
    expect(html).toContain('bgcolor="#F3ECE1"');
    expect(html).toContain("max-width:600px");
    expect(html).toContain('bgcolor="#FAF6F0"');
    expect(html).toContain("1px solid #E4D7C5");
    expect(html).toContain('bgcolor="#8F4F28"');
    expect(html).toContain("border-radius:10px");
    expect(html).toContain(
      'src="https://www.sourdoughhousebakery.com/brand/logo-sourdough-house-bakery-copper.png"'
    );
    expect(html).toContain('alt="Sourdough House Bakery"');
    expect(html).toContain('width="176"');
    expect(html).toContain('height="140"');
    expect(html).toContain("DOUBLE OAK, TEXAS");
    expect(html).toContain("letter-spacing:0.12em");
    expect(html).toContain("Georgia, 'Times New Roman', serif");
    expect(html).toContain("color:#FFFFFF");
    expect(html).not.toContain('font-family:-apple-system, BlinkMacSystemFont, "Segoe UI"');
    expect(html).toContain("#2C1F17");
    expect(html).toContain("#3B2B21");
    expect(html).toContain("#F4EDE2");
    expect(html).toContain("padding:16px 18px");
    expect(html).toContain('bgcolor="#A9432C"');
    expect(html).toContain("padding:13px 28px");
    expect(html).toContain("https://www.sourdoughhousebakery.com/menu");
    expect(html).toContain("https://www.instagram.com/sourdoughhousebakery2026/");
    expect(html).toContain("https://hotplate.com/sourdoughhouse43");
    expect(html).toContain(unsubscribeUrl.replaceAll("&", "&amp;"));
    expect(html).not.toContain("<style");
    expect(html).not.toContain("display:flex");
    expect(html).not.toContain("display:grid");
  });

  it("provides a matching plain-text version with the signed unsubscribe URL", () => {
    expect(text).toContain(WELCOME_EMAIL_PREVIEW);
    expect(text).toContain("Hi neighbor,");
    expect(text).toContain("WHAT TO EXPECT");
    expect(text).toContain("Browse the Full Menu: https://www.sourdoughhousebakery.com/menu");
    expect(text).toContain("Mindy & Ray");
    expect(text).toContain(unsubscribeUrl);
  });

  it("follows bakery brand language guardrails", () => {
    const combined = `${html}\n${text}`;
    expect(combined).toContain("Sourdough House Bakery");
    expect(combined).not.toMatch(/\bThis Week\b/i);
    expect(combined).not.toMatch(/\bArtisan\b/i);
    expect(combined).not.toMatch(/\blove\b/i);
    expect(combined.replaceAll("bi-weekly", "").replaceAll("Bi-weekly", "")).not.toMatch(/\bWeekly\b/);
  });
});
