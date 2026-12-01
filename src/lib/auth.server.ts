import { createClient } from "@supabase/supabase-js";

export async function passwordSignInByMobile(mobile: string, password: string) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: prof } = await supabaseAdmin.from("profiles").select("email").eq("mobile", mobile).maybeSingle();
  const generic = { error: "Mobile number or password is incorrect." } as const;
  if (!prof?.email) return generic;
  const client = createClient(process.env["SUPABASE_URL"]!, process.env["SUPABASE_PUBLISHABLE_KEY"]!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await client.auth.signInWithPassword({ email: prof.email, password });
  if (error || !data.session) {
    if (error?.message.toLowerCase().includes("not confirmed")) return { error: "EMAIL_NOT_CONFIRMED", email: prof.email };
    return generic;
  }
  return { access_token: data.session.access_token, refresh_token: data.session.refresh_token };
}


export async function syncVerified(userId: string) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data } = await supabaseAdmin.auth.admin.getUserById(userId);
  const u = data.user;
  if (!u) return;
  await supabaseAdmin.from("profiles").update({
    email: u.email ?? null,
    email_verified: !!u.email_confirmed_at,
    phone_verified: !!u.phone_confirmed_at,
    ...(u.phone_confirmed_at && u.phone ? { mobile: u.phone.startsWith("+") ? u.phone : `+${u.phone}` } : {}),
  }).eq("id", userId);
}

export async function mobileTaken(mobile: string, exceptId?: string) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data } = await supabaseAdmin.from("profiles").select("id").eq("mobile", mobile).maybeSingle();
  return !!data && data.id !== exceptId;
}
