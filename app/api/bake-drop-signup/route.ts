import { NextResponse } from "next/server";
import { BAKE_DROP_MESSAGES, isValidBakeDropEmail, normalizeBakeDropEmail } from "@/lib/bake-drop/email";
import { notifyNewBakeDropSubscriber } from "@/lib/bake-drop/resend";
import { saveBakeDropSubscriber } from "@/lib/bake-drop/store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ status: "invalid", message: BAKE_DROP_MESSAGES.invalid }, { status: 400 });
  }

  const email = payload && typeof payload === "object" && "email" in payload ? String((payload as { email: unknown }).email ?? "") : "";
  if (!isValidBakeDropEmail(email)) {
    return NextResponse.json({ status: "invalid", message: BAKE_DROP_MESSAGES.invalid }, { status: 400 });
  }

  try {
    const result = await saveBakeDropSubscriber(email);
    if (result.status === "success") {
      try {
        await notifyNewBakeDropSubscriber(normalizeBakeDropEmail(email));
      } catch (error) {
        console.error("Bake Drop List Resend follow-up failed", error);
      }
    }
    const statusCode = result.status === "success" ? 201 : result.status === "already-subscribed" ? 200 : 503;
    return NextResponse.json(result, { status: statusCode });
  } catch (error) {
    console.error("Bake Drop List signup crashed", error);
    return NextResponse.json({ status: "error", message: BAKE_DROP_MESSAGES.error }, { status: 503 });
  }
}
