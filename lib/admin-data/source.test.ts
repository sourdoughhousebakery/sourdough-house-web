import { afterEach, describe, expect, it } from "vitest";
import { diskAdminDataSource } from "./disk";
import { createAdminDataSource, hasSupabaseAdminConfig } from "./source";

const originalEnv = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL,
  secret: process.env.SUPABASE_SECRET_KEY
};

afterEach(() => {
  process.env.NEXT_PUBLIC_SUPABASE_URL = originalEnv.url;
  process.env.SUPABASE_SECRET_KEY = originalEnv.secret;
});

describe("createAdminDataSource", () => {
  it("falls back to disk when supabase is requested without preview credentials", () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.SUPABASE_SECRET_KEY;

    expect(hasSupabaseAdminConfig()).toBe(false);
    expect(createAdminDataSource("supabase")).toBe(diskAdminDataSource);
  });
});
