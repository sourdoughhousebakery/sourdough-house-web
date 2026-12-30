import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { markBakeDropContactUnsubscribed } from "@/lib/bake-drop/resend";
import { signBakeDropUnsubscribeToken } from "@/lib/bake-drop/unsubscribe";
import { GET, POST } from "./route";

vi.mock("@/lib/bake-drop/resend", () => ({ markBakeDropContactUnsubscribed: vi.fn() }));

const originalEnv = { ...process.env };

function unsubscribeRequest(method: "GET" | "POST", email?: string, token?: string) {
  const url = new URL("http://example.test/api/bake-drop-unsubscribe");
  if (email) url.searchParams.set("email", email);
  if (token) url.searchParams.set("token", token);
  return new Request(url, {
    method,
    headers: method === "POST" ? { "content-type": "application/x-www-form-urlencoded" } : undefined,
    body: method === "POST" ? "List-Unsubscribe=One-Click" : undefined
  });
}

describe("/api/bake-drop-unsubscribe", () => {
  beforeEach(() => {
    process.env.RESEND_API_KEY = "re_test_secret";
    vi.resetAllMocks();
    vi.mocked(markBakeDropContactUnsubscribed).mockResolvedValue(undefined);
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("unsubscribes on a valid GET token and renders the confirmation page", async () => {
    const token = signBakeDropUnsubscribeToken("melinda@example.com");
    const response = await GET(unsubscribeRequest("GET", "melinda@example.com", token));
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/html");
    expect(html).toContain("unsubscribed from the Sourdough House Bakery Bake Drop List");
    expect(html).toContain("#F3ECE1");
    expect(markBakeDropContactUnsubscribed).toHaveBeenCalledWith("melinda@example.com");
  });

  it("unsubscribes on a valid one-click POST", async () => {
    const token = signBakeDropUnsubscribeToken("ray@example.com");
    const response = await POST(unsubscribeRequest("POST", "ray@example.com", token));

    expect(response.status).toBe(200);
    expect(markBakeDropContactUnsubscribed).toHaveBeenCalledWith("ray@example.com");
  });

  it("rejects missing or invalid tokens with 400", async () => {
    const missing = await GET(unsubscribeRequest("GET", "melinda@example.com"));
    const invalidGet = await GET(unsubscribeRequest("GET", "melinda@example.com", "deadbeef"));
    const invalidPost = await POST(unsubscribeRequest("POST", "melinda@example.com", "deadbeef"));

    expect(missing.status).toBe(400);
    expect(invalidGet.status).toBe(400);
    expect(invalidPost.status).toBe(400);
    expect(markBakeDropContactUnsubscribed).not.toHaveBeenCalled();
  });
});
