import { diskAdminDataSource } from "./disk";
import { SupabaseAdminDataSource } from "./supabase";
import type { AdminDataSource } from "./types";

export type AdminDataSourceKind = "disk" | "supabase";

export function getAdminDataSourceKind(): AdminDataSourceKind {
  return process.env.ADMIN_DATA_SOURCE === "supabase" ? "supabase" : "disk";
}

export function hasSupabaseAdminConfig() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SECRET_KEY);
}

export function createAdminDataSource(kind: AdminDataSourceKind = getAdminDataSourceKind()): AdminDataSource {
  if (kind === "supabase") {
    if (!hasSupabaseAdminConfig()) {
      console.warn("Supabase admin source is not fully configured; using the local disk catalog so preview builds can still run.");
      return diskAdminDataSource;
    }
    return new SupabaseAdminDataSource();
  }

  return diskAdminDataSource;
}

export const adminDataSource = createAdminDataSource();
