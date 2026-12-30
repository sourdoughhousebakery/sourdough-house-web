import { NextResponse } from "next/server";
import { isValidBakeDropEmail, normalizeBakeDropEmail } from "@/lib/bake-drop/email";
import { markBakeDropContactUnsubscribed } from "@/lib/bake-drop/resend";
import { verifyBakeDropUnsubscribeToken } from "@/lib/bake-drop/unsubscribe";

export const dynamic = "force-dynamic";

function readUnsubscribeParams(request: Request) {
  const url = new URL(request.url);
  const email = url.searchParams.get("email") ?? "";
  const token = url.searchParams.get("token") ?? "";
  return { email, token };
}

function confirmationPage() {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Unsubscribed · Sourdough House Bakery</title>
  </head>
  <body style="margin:0;background:#F3ECE1;color:#2C1F17;font-family:Georgia, 'Times New Roman', serif;">
    <main style="max-width:560px;margin:48px auto;padding:32px 28px;background:#FAF6F0;border:1px solid #E4D7C5;border-top:4px solid #8F4F28;border-radius:10px;">
      <p style="margin:0 0 8px 0;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#8F4F28;">Double Oak, Texas</p>
      <h1 style="margin:0 0 16px 0;font-size:28px;line-height:1.3;font-weight:normal;">You're unsubscribed</h1>
      <p style="margin:0 0 16px 0;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;font-size:15px;line-height:1.6;color:#3B2B21;">You've been unsubscribed from the Sourdough House Bakery Bake Drop List. You will no longer receive bake drop emails from us.</p>
      <p style="margin:0;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;font-size:15px;line-height:1.6;"><a href="https://www.sourdoughhousebakery.com" style="color:#8F4F28;">Return to Sourdough House Bakery</a></p>
    </main>
  </body>
</html>`;
}

function invalidPage() {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Unsubscribe link invalid · Sourdough House Bakery</title>
  </head>
  <body style="margin:0;background:#F3ECE1;color:#2C1F17;font-family:Georgia, 'Times New Roman', serif;">
    <main style="max-width:560px;margin:48px auto;padding:32px 28px;background:#FAF6F0;border:1px solid #E4D7C5;border-top:4px solid #8F4F28;border-radius:10px;">
      <h1 style="margin:0 0 16px 0;font-size:28px;line-height:1.3;font-weight:normal;">This unsubscribe link is invalid</h1>
      <p style="margin:0;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;font-size:15px;line-height:1.6;color:#3B2B21;">Please use the unsubscribe link from a Sourdough House Bakery Bake Drop List email, or contact us at info@sourdoughhousebakery.com.</p>
    </main>
  </body>
</html>`;
}

async function unsubscribeContact(email: string) {
  if (!process.env.RESEND_API_KEY?.trim()) return;
  await markBakeDropContactUnsubscribed(email);
}

async function handleUnsubscribe(request: Request, mode: "html" | "status") {
  const { email, token } = readUnsubscribeParams(request);
  if (!isValidBakeDropEmail(email) || !verifyBakeDropUnsubscribeToken(email, token)) {
    if (mode === "html") {
      return new NextResponse(invalidPage(), {
        status: 400,
        headers: { "content-type": "text/html; charset=utf-8" }
      });
    }
    return NextResponse.json({ error: "Invalid unsubscribe token" }, { status: 400 });
  }

  const normalizedEmail = normalizeBakeDropEmail(email);

  try {
    await unsubscribeContact(normalizedEmail);
  } catch (error) {
    console.error("Bake Drop List unsubscribe failed", error);
    if (mode === "html") {
      return new NextResponse("We could not complete this unsubscribe request. Please try again in a moment.", {
        status: 503,
        headers: { "content-type": "text/plain; charset=utf-8" }
      });
    }
    return NextResponse.json({ error: "Unsubscribe failed" }, { status: 503 });
  }

  if (mode === "html") {
    return new NextResponse(confirmationPage(), {
      status: 200,
      headers: { "content-type": "text/html; charset=utf-8" }
    });
  }

  return new NextResponse(null, { status: 200 });
}

export async function GET(request: Request) {
  return handleUnsubscribe(request, "html");
}

export async function POST(request: Request) {
  return handleUnsubscribe(request, "status");
}
