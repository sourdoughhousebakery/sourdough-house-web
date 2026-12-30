import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  markBakeDropContactUnsubscribed,
  notifyNewBakeDropSubscriber,
  sendBakeDropWelcomeEmail,
  syncBakeDropContact
} from "./resend";
import { signBakeDropUnsubscribeToken } from "./unsubscribe";
import { WELCOME_EMAIL_SUBJECT } from "./welcome-template";

const originalEnv = { ...process.env };

function jsonResponse(status: number, body: unknown = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" }
  });
}

describe("bake drop Resend helpers", () => {
  beforeEach(() => {
    process.env.RESEND_API_KEY = "re_test_secret";
    process.env.RESEND_SEGMENT_ID = "seg_bake_drop";
    process.env.NEXT_PUBLIC_SITE_URL = "https://www.sourdoughhousebakery.com";
    vi.stubGlobal("fetch", vi.fn());
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("creates a subscribed contact on the Bake Drop List segment", async () => {
    vi.mocked(fetch).mockResolvedValue(jsonResponse(201, { id: "contact_1" }));

    await syncBakeDropContact("Melinda@Example.com");

    expect(fetch).toHaveBeenNthCalledWith(
      1,
      "https://api.resend.com/contacts",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          email: "melinda@example.com",
          unsubscribed: false,
          segments: [{ id: "seg_bake_drop" }]
        })
      })
    );
    expect(fetch).toHaveBeenNthCalledWith(
      2,
      "https://api.resend.com/contacts/melinda%40example.com",
      expect.objectContaining({
        method: "PATCH",
        body: JSON.stringify({ unsubscribed: false })
      })
    );
    expect(fetch).toHaveBeenNthCalledWith(
      3,
      "https://api.resend.com/contacts/melinda%40example.com/segments/seg_bake_drop",
      expect.objectContaining({ method: "POST" })
    );
  });

  it("upserts an existing contact and adds the Bake Drop List segment", async () => {
    vi.mocked(fetch)
      .mockResolvedValueOnce(jsonResponse(409, { message: "Contact already exists" }))
      .mockResolvedValueOnce(jsonResponse(200, { id: "contact_1" }))
      .mockResolvedValueOnce(jsonResponse(201, { id: "seg_bake_drop" }));

    await syncBakeDropContact("melinda@example.com");

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      "https://api.resend.com/contacts/melinda%40example.com",
      expect.objectContaining({
        method: "PATCH",
        body: JSON.stringify({ unsubscribed: false })
      })
    );
    expect(fetch).toHaveBeenNthCalledWith(
      3,
      "https://api.resend.com/contacts/melinda%40example.com/segments/seg_bake_drop",
      expect.objectContaining({ method: "POST" })
    );
  });

  it("sends the branded welcome email with one-click unsubscribe headers", async () => {
    vi.mocked(fetch).mockResolvedValue(jsonResponse(200, { id: "email_1" }));

    await sendBakeDropWelcomeEmail("melinda@example.com");

    expect(fetch).toHaveBeenCalledTimes(1);
    const [, init] = vi.mocked(fetch).mock.calls[0] as [string, RequestInit];
    expect(init.method).toBe("POST");
    expect(init.headers).toMatchObject({
      Authorization: "Bearer re_test_secret",
      "Idempotency-Key": "welcome-email/melinda@example.com"
    });

    const payload = JSON.parse(String(init.body)) as {
      from: string;
      reply_to: string;
      to: string[];
      subject: string;
      html: string;
      text: string;
      headers: Record<string, string>;
    };
    const token = signBakeDropUnsubscribeToken("melinda@example.com");
    const unsubscribeUrl = `https://www.sourdoughhousebakery.com/api/bake-drop-unsubscribe?email=melinda%40example.com&token=${token}`;

    expect(payload.from).toBe("Sourdough House Bakery <info@sourdoughhousebakery.com>");
    expect(payload.reply_to).toBe("info@sourdoughhousebakery.com");
    expect(payload.to).toEqual(["melinda@example.com"]);
    expect(payload.subject).toBe(WELCOME_EMAIL_SUBJECT);
    expect(payload.html).toContain("Hi neighbor,");
    expect(payload.text).toContain(unsubscribeUrl);
    expect(payload.headers["List-Unsubscribe"]).toBe(`<${unsubscribeUrl}>`);
    expect(payload.headers["List-Unsubscribe-Post"]).toBe("List-Unsubscribe=One-Click");
  });

  it("marks a contact unsubscribed in Resend", async () => {
    vi.mocked(fetch).mockResolvedValue(jsonResponse(200, { id: "contact_1" }));

    await markBakeDropContactUnsubscribed("melinda@example.com");

    expect(fetch).toHaveBeenCalledWith(
      "https://api.resend.com/contacts/melinda%40example.com",
      expect.objectContaining({
        method: "PATCH",
        body: JSON.stringify({ unsubscribed: true })
      })
    );
  });

  it("skips Resend when the API key is missing", async () => {
    delete process.env.RESEND_API_KEY;
    await notifyNewBakeDropSubscriber("melinda@example.com");
    expect(fetch).not.toHaveBeenCalled();
  });

  it("logs Resend failures without throwing", async () => {
    vi.mocked(fetch).mockRejectedValue(new Error("network down"));

    await expect(notifyNewBakeDropSubscriber("melinda@example.com")).resolves.toBeUndefined();
    expect(console.error).toHaveBeenCalled();
  });
});
