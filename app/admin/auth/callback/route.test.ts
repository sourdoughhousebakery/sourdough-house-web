import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { GET } from "./route";

vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient: vi.fn() }));

const exchangeCodeForSession = vi.fn();
const signOut = vi.fn();

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv("ADMIN_GOOGLE_LOGIN", "true");
  vi.stubEnv("ADMIN_EMAILS", "admin@example.com");
  vi.mocked(createSupabaseServerClient).mockResolvedValue({
    auth: { exchangeCodeForSession, signOut }
  } as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>);
});

afterEach(() => vi.unstubAllEnvs());

const request = new Request("https://example.com/admin/auth/callback?code=example&next=//other.example");

describe("Google admin callback", () => {
  it("redirects an allowed account to the fixed admin path", async () => {
    exchangeCodeForSession.mockResolvedValue({ data: { user: { email: "admin@example.com" } } });
    const response = await GET(request);
    expect(response.status).toBe(303);
    expect(response.headers.get("Location")).toBe("/admin");
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });

  it("signs out a Google account outside the allowlist", async () => {
    exchangeCodeForSession.mockResolvedValue({ data: { user: { email: "other@example.com" } } });
    expect((await GET(request)).headers.get("Location")).toBe("/admin/login?google=denied");
    expect(signOut).toHaveBeenCalledWith({ scope: "local" });
  });

  it("does not exchange a code while disabled", async () => {
    vi.stubEnv("ADMIN_GOOGLE_LOGIN", "false");
    expect((await GET(request)).headers.get("Location")).toBe("/admin/login?google=failed");
    expect(exchangeCodeForSession).not.toHaveBeenCalled();
  });
});
