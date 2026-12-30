import { beforeEach, describe, expect, it, vi } from "vitest";
import { notifyNewBakeDropSubscriber } from "@/lib/bake-drop/resend";
import { saveBakeDropSubscriber } from "@/lib/bake-drop/store";
import { POST } from "./route";

vi.mock("@/lib/bake-drop/store", () => ({ saveBakeDropSubscriber: vi.fn() }));
vi.mock("@/lib/bake-drop/resend", () => ({ notifyNewBakeDropSubscriber: vi.fn() }));

function signupRequest(body: unknown) {
  return new Request("http://example.test/api/bake-drop-signup", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  });
}

describe("POST /api/bake-drop-signup", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(notifyNewBakeDropSubscriber).mockResolvedValue(undefined);
  });

  it("rejects invalid emails and phone numbers", async () => {
    const response = await POST(signupRequest({ email: "555-0100" }));
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ status: "invalid" });
    expect(saveBakeDropSubscriber).not.toHaveBeenCalled();
    expect(notifyNewBakeDropSubscriber).not.toHaveBeenCalled();
  });

  it("returns success for a new subscriber and syncs Resend", async () => {
    vi.mocked(saveBakeDropSubscriber).mockResolvedValue({
      status: "success",
      message: "You're on the list! We'll email you ahead of our next Double Oak bake."
    });

    const response = await POST(signupRequest({ email: "Melinda@Example.com" }));
    expect(response.status).toBe(201);
    expect(saveBakeDropSubscriber).toHaveBeenCalledWith("Melinda@Example.com");
    expect(notifyNewBakeDropSubscriber).toHaveBeenCalledWith("melinda@example.com");
  });

  it("returns already-subscribed without re-sending the welcome email", async () => {
    vi.mocked(saveBakeDropSubscriber).mockResolvedValue({
      status: "already-subscribed",
      message: "Looks like you're already on the Bake Drop List—watch your inbox before our next drop."
    });

    const response = await POST(signupRequest({ email: "ray@example.com" }));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ status: "already-subscribed" });
    expect(notifyNewBakeDropSubscriber).not.toHaveBeenCalled();
  });

  it("keeps a successful signup when Resend follow-up fails", async () => {
    vi.mocked(saveBakeDropSubscriber).mockResolvedValue({
      status: "success",
      message: "You're on the list! We'll email you ahead of our next Double Oak bake."
    });
    vi.mocked(notifyNewBakeDropSubscriber).mockRejectedValue(new Error("Resend unavailable"));
    vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await POST(signupRequest({ email: "melinda@example.com" }));
    expect(response.status).toBe(201);
    expect(await response.json()).toMatchObject({ status: "success" });
  });

  it("returns a safe error when persistence is unavailable", async () => {
    vi.mocked(saveBakeDropSubscriber).mockRejectedValue(new Error("relation does not exist"));
    const response = await POST(signupRequest({ email: "melinda@example.com" }));
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ status: "error" });
    expect(notifyNewBakeDropSubscriber).not.toHaveBeenCalled();
  });
});
