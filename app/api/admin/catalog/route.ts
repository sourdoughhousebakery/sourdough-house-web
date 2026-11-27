import { NextResponse } from "next/server";
import { requireAdminApiUser } from "@/lib/admin-auth/admin";
import { adminDataSource } from "@/lib/admin-data/source";

export const dynamic = "force-dynamic";

export async function GET() {
  const denied = await requireAdminApiUser();
  if (denied) return denied;

  return NextResponse.json(await adminDataSource.catalog.list());
}

export async function POST(request: Request) {
  const denied = await requireAdminApiUser();
  if (denied) return denied;

  return NextResponse.json(await adminDataSource.catalog.create(await request.json()));
}

export async function PATCH(request: Request) {
  const denied = await requireAdminApiUser();
  if (denied) return denied;

  const ids: unknown = await request.json().catch(() => null);
  if (!Array.isArray(ids) || ids.some((id) => typeof id !== "string" || !id) || new Set(ids).size !== ids.length) {
    return NextResponse.json({ error: "Send a list of distinct catalog item IDs." }, { status: 400 });
  }

  try {
    return NextResponse.json(await adminDataSource.catalog.reorder(ids));
  } catch (error) {
    const message = "The catalog changed. Refresh the page before saving the order.";
    if (error instanceof Error && error.message === message) {
      return NextResponse.json({ error: message }, { status: 409 });
    }
    console.error("Could not save catalog order", error);
    return NextResponse.json({ error: "Could not save catalog order." }, { status: 500 });
  }
}
