import { isAdminEmailAllowed } from "@/lib/admin-auth/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function redirectTo(path: string) {
  return new Response(null, {
    status: 303,
    headers: { Location: path, "Cache-Control": "no-store" }
  });
}

export async function GET(request: Request) {
  const failure = "/admin/login?google=failed";
  const code = new URL(request.url).searchParams.get("code");
  if (process.env.ADMIN_GOOGLE_LOGIN !== "true" || !code) return redirectTo(failure);

  const supabase = await createSupabaseServerClient();
  if (!supabase) return redirectTo(failure);

  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error || !data.user) return redirectTo(failure);

  if (!isAdminEmailAllowed(data.user.email, undefined, false)) {
    await supabase.auth.signOut({ scope: "local" });
    return redirectTo("/admin/login?google=denied");
  }

  return redirectTo("/admin");
}
