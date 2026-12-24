import { promises as fs } from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { BAKE_DROP_MESSAGES, normalizeBakeDropEmail, type BakeDropSignupResult } from "./email";

type SubscriberRow = {
  email: string;
  email_normalized: string;
  created_at?: string;
};

const diskPath = path.join(process.cwd(), "data", "bake-drop-subscribers.json");

function isMissingRelation(error: { message?: string; code?: string } | null) {
  if (!error) return false;
  const message = error.message?.toLowerCase() ?? "";
  return (
    error.code === "42P01" ||
    error.code === "PGRST205" ||
    message.includes("bake_drop_subscribers") ||
    message.includes("does not exist") ||
    message.includes("schema cache")
  );
}

function isUniqueViolation(error: { message?: string; code?: string } | null) {
  if (!error) return false;
  const message = error.message?.toLowerCase() ?? "";
  return error.code === "23505" || message.includes("duplicate") || message.includes("unique");
}

function createServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secretKey) return null;
  return createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
}

async function readDiskSubscribers(): Promise<SubscriberRow[]> {
  try {
    const raw = await fs.readFile(diskPath, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as SubscriberRow[]) : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

async function writeDiskSubscribers(rows: SubscriberRow[]) {
  await fs.mkdir(path.dirname(diskPath), { recursive: true });
  await fs.writeFile(diskPath, `${JSON.stringify(rows, null, 2)}\n`, "utf8");
}

async function saveToDisk(email: string, emailNormalized: string): Promise<BakeDropSignupResult> {
  const rows = await readDiskSubscribers();
  if (rows.some((row) => row.email_normalized === emailNormalized)) {
    return { status: "already-subscribed", message: BAKE_DROP_MESSAGES.alreadySubscribed };
  }
  rows.push({ email, email_normalized: emailNormalized, created_at: new Date().toISOString() });
  await writeDiskSubscribers(rows);
  return { status: "success", message: BAKE_DROP_MESSAGES.success };
}

export async function saveBakeDropSubscriber(email: string): Promise<BakeDropSignupResult> {
  const emailNormalized = normalizeBakeDropEmail(email);
  const client = createServiceClient();

  if (!client) {
    try {
      return await saveToDisk(email.trim(), emailNormalized);
    } catch (error) {
      console.error("Bake Drop List disk fallback failed", error);
      return { status: "error", message: BAKE_DROP_MESSAGES.error };
    }
  }

  const { error } = await client.from("bake_drop_subscribers").insert({
    email: email.trim(),
    email_normalized: emailNormalized
  });

  if (!error) {
    return { status: "success", message: BAKE_DROP_MESSAGES.success };
  }

  if (isUniqueViolation(error)) {
    return { status: "already-subscribed", message: BAKE_DROP_MESSAGES.alreadySubscribed };
  }

  if (isMissingRelation(error)) {
    try {
      return await saveToDisk(email.trim(), emailNormalized);
    } catch (fallbackError) {
      console.error("Bake Drop List table is not available yet", error, fallbackError);
      return { status: "error", message: BAKE_DROP_MESSAGES.error };
    }
  }

  console.error("Bake Drop List signup failed", error);
  return { status: "error", message: BAKE_DROP_MESSAGES.error };
}
