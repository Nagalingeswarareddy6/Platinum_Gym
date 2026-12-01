import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { mobileTaken, passwordSignInByMobile, syncVerified } from "./auth.server";

const mobile = z.string().regex(/^\+91[6-9]\d{9}$/);

export const signInWithMobile = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ mobile, password: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => passwordSignInByMobile(data.mobile, data.password));

export const checkMobileAvailable = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ mobile }).parse(d))
  .handler(async ({ data }) => ({ available: !(await mobileTaken(data.mobile)) }));

export const syncMyVerification = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await syncVerified(context.userId);
    return { ok: true };
  });
