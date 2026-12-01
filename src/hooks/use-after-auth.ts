import { useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { nextStepFor, useAuth } from "./use-auth";
import { safeRedirect } from "@/lib/gym-rules";

export const PLAN_KEY = "pg_selected_plan";

/** Sends a freshly signed-in user to the step they still need, or back to the chosen plan / redirect. */
export function useAfterAuth() {
  const navigate = useNavigate();
  const { refreshProfile } = useAuth();
  return async (redirect?: string | null) => {
    const { data } = await supabase.auth.getSession();
    if (!data.session) return;
    const profile = await refreshProfile();
    const step = nextStepFor(data.session, profile);
    if (step === "/signup") return navigate({ to: "/signup", search: { step: 3 } });
    if (step === "/onboarding") return navigate({ to: "/onboarding" });
    const plan = sessionStorage.getItem(PLAN_KEY);
    if (plan) {
      sessionStorage.removeItem(PLAN_KEY);
      return navigate({ to: "/", hash: `plan-${plan}` });
    }
    const r = safeRedirect(redirect);
    return r ? navigate({ to: r }) : navigate({ to: "/" });
  };
}
