import { normalizeBakeDropEmail } from "./email";
import { buildBakeDropUnsubscribeUrl } from "./unsubscribe";
import {
  WELCOME_EMAIL_FROM,
  WELCOME_EMAIL_REPLY_TO,
  WELCOME_EMAIL_SUBJECT,
  renderBakeDropWelcomeEmail
} from "./welcome-template";

const RESEND_API_BASE = "https://api.resend.com";

type ResendRequestOptions = {
  method: "POST" | "PATCH";
  path: string;
  body?: unknown;
  idempotencyKey?: string;
};

function getResendApiKey() {
  return process.env.RESEND_API_KEY?.trim() || "";
}

function getResendSegmentId() {
  return process.env.RESEND_SEGMENT_ID?.trim() || "";
}

async function readResendError(response: Response) {
  try {
    const payload = (await response.json()) as { message?: string; name?: string };
    return payload.message || payload.name || response.statusText;
  } catch {
    return response.statusText;
  }
}

async function resendRequest({ method, path, body, idempotencyKey }: ResendRequestOptions) {
  const apiKey = getResendApiKey();
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  const headers: Record<string, string> = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json"
  };
  if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;

  const response = await fetch(`${RESEND_API_BASE}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body)
  });

  if (!response.ok) {
    const detail = await readResendError(response);
    const error = new Error(`Resend ${method} ${path} failed (${response.status}): ${detail}`) as Error & {
      status?: number;
    };
    error.status = response.status;
    throw error;
  }

  return response;
}

function isExistingContactError(error: unknown) {
  const status = typeof error === "object" && error && "status" in error ? Number((error as { status?: number }).status) : 0;
  const message = error instanceof Error ? error.message.toLowerCase() : "";
  return status === 409 || message.includes("already exists") || message.includes("contact already");
}

export async function syncBakeDropContact(email: string) {
  const normalizedEmail = normalizeBakeDropEmail(email);
  const segmentId = getResendSegmentId();
  const payload: { email: string; unsubscribed: false; segments?: Array<{ id: string }> } = {
    email: normalizedEmail,
    unsubscribed: false
  };
  if (segmentId) payload.segments = [{ id: segmentId }];

  try {
    await resendRequest({ method: "POST", path: "/contacts", body: payload });
  } catch (error) {
    if (!isExistingContactError(error)) throw error;
  }

  // Reinforce subscription state even when create succeeds quietly for an existing contact.
  await resendRequest({
    method: "PATCH",
    path: `/contacts/${encodeURIComponent(normalizedEmail)}`,
    body: { unsubscribed: false }
  });

  if (segmentId) {
    try {
      await resendRequest({
        method: "POST",
        path: `/contacts/${encodeURIComponent(normalizedEmail)}/segments/${encodeURIComponent(segmentId)}`
      });
    } catch (error) {
      const status = typeof error === "object" && error && "status" in error ? Number((error as { status?: number }).status) : 0;
      if (status !== 409) throw error;
    }
  }
}

export async function sendBakeDropWelcomeEmail(email: string) {
  const normalizedEmail = normalizeBakeDropEmail(email);
  const unsubscribeUrl = buildBakeDropUnsubscribeUrl(normalizedEmail);
  const content = renderBakeDropWelcomeEmail(unsubscribeUrl);

  await resendRequest({
    method: "POST",
    path: "/emails",
    idempotencyKey: `welcome-email/${normalizedEmail}`.slice(0, 256),
    body: {
      from: WELCOME_EMAIL_FROM,
      reply_to: WELCOME_EMAIL_REPLY_TO,
      to: [normalizedEmail],
      subject: WELCOME_EMAIL_SUBJECT,
      html: content.html,
      text: content.text,
      headers: {
        "List-Unsubscribe": `<${unsubscribeUrl}>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click"
      }
    }
  });
}

export async function markBakeDropContactUnsubscribed(email: string) {
  const normalizedEmail = normalizeBakeDropEmail(email);
  await resendRequest({
    method: "PATCH",
    path: `/contacts/${encodeURIComponent(normalizedEmail)}`,
    body: { unsubscribed: true }
  });
}

export async function notifyNewBakeDropSubscriber(email: string) {
  if (!getResendApiKey()) return;

  const normalizedEmail = normalizeBakeDropEmail(email);

  try {
    await syncBakeDropContact(normalizedEmail);
  } catch (error) {
    console.error("Bake Drop List Resend contact sync failed", error);
  }

  try {
    await sendBakeDropWelcomeEmail(normalizedEmail);
  } catch (error) {
    console.error("Bake Drop List welcome email failed", error);
  }
}
