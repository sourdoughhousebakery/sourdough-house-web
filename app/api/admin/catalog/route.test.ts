import { NextResponse } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { requireAdminApiUser } from "@/lib/admin-auth/admin";
import { adminDataSource } from "@/lib/admin-data/source";
import { PATCH } from "./route";

vi.mock("@/lib/admin-auth/admin", () => ({ requireAdminApiUser: vi.fn() }));
vi.mock("@/lib/admin-data/source", () => ({ adminDataSource: { catalog: { reorder: vi.fn() } } }));

function orderRequest(body: unknown) {
  return new Request("http://example.test/api/admin/catalog", {
    method: "PATCH",
    body: JSON.stringify(body)
  });
}

describe("PATCH /api/admin/catalog", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(requireAdminApiUser).mockResolvedValue(null);
  });

  it("checks admin access before saving the order", async () => {
    vi.mocked(requireAdminApiUser).mockResolvedValue(NextResponse.json({ error: "Admin access required." }, { status: 403 }));

    expect((await PATCH(orderRequest(["a", "b"]))).status).toBe(403);
    expect(adminDataSource.catalog.reorder).not.toHaveBeenCalled();
  });

  it("rejects duplicate item IDs", async () => {
    expect((await PATCH(orderRequest(["a", "a"]))).status).toBe(400);
    expect(adminDataSource.catalog.reorder).not.toHaveBeenCalled();
  });

  it("returns the saved order", async () => {
    vi.mocked(adminDataSource.catalog.reorder).mockResolvedValue([]);
    const response = await PATCH(orderRequest(["b", "a"]));

    expect(adminDataSource.catalog.reorder).toHaveBeenCalledWith(["b", "a"]);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual([]);
  });

  it("reports a stale catalog as a conflict", async () => {
    vi.mocked(adminDataSource.catalog.reorder).mockRejectedValue(
      new Error("The catalog changed. Refresh the page before saving the order.")
    );

    expect((await PATCH(orderRequest(["a"]))).status).toBe(409);
  });
});
