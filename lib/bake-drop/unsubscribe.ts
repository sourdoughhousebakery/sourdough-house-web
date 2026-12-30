import { createHmac, timingSafeEqual } from "node:crypto";
import { isValidBakeDropEmail, normalizeBakeDropEmail } from "./email";

export const BAKE_DROP_SITE_URL_FALLBACK = "https://www.sourdoughhousebakery.com";

export function getBakeDropSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return (configured || BAKE_DROP_SITE_URL_FALLBACK).replace(/\/+$/, "");
}

export function getBakeDropUnsubscribeSecret() {
  return process.env.RESEND_API_KEY?.trim() || process.env.SUPABASE_SECRET_KEY?.trim() || "";
}

export function signBakeDropUnsubscribeToken(email: string, secret = getBakeDropUnsubscribeSecret()) {
  const normalizedEmail = normalizeBakeDropEmail(email);
  return createHmac("sha256", secret).update(normalizedEmail).digest("hex");
}

export function verifyBakeDropUnsubscribeToken(email: string, token: string, secret = getBakeDropUnsubscribeSecret()) {
  if (!secret || !token || !isValidBakeDropEmail(email)) return false;

  const expected = signBakeDropUnsubscribeToken(email, secret);
  const expectedBuffer = Buffer.from(expected, "utf8");
  const actualBuffer = Buffer.from(token, "utf8");
  if (expectedBuffer.length !== actualBuffer.length) return false;
  return timingSafeEqual(expectedBuffer, actualBuffer);
}

export function buildBakeDropUnsubscribeUrl(email: string, siteUrl = getBakeDropSiteUrl()) {
  const normalizedEmail = normalizeBakeDropEmail(email);
  const token = signBakeDropUnsubscribeToken(normalizedEmail);
  const params = new URLSearchParams({ email: normalizedEmail, token });
  return `${siteUrl}/api/bake-drop-unsubscribe?${params.toString()}`;
}
