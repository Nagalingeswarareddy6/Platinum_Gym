import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PriceCards } from "@/components/site/Pricing";
import { Icon, WhatsAppIcon } from "@/components/site/icons";
import { EXPERIENCE, GOALS, GYM, TIMES } from "@/config/gym";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { planName, recommendedPlanId } from "@/lib/gym-rules";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/onboarding")({
  head: () => ({ meta: [{ title: "Your Goal – Platinum Gym Unisex" }, { name: "description", content: "Set your fitness goal." }, { property: "og:title", content: "Your Goal – Platinum Gym Unisex" }, { property: "og:description", content: "Set your fitness goal." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Onboarding,
});

function Onboarding() {
  const { session, profile, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<string | null>(null);
  const [exp, setExp] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [plan, setPlan] = useState<string | null>(null);

  async function save(p: string | null) {
    if (!session) return;
    const { error } = await supabase.from("profiles").update({ goal, experience_level: exp, preferred_time: time, selected_plan: p }).eq("id", session.user.id);
    if (error) { toast.error("Could not save. Please try again."); return; }
    setPlan(p); await refreshProfile(); setStep(4);
  }
  const goalTitle = GOALS.find((g) => g.id === goal)?.title ?? "";
  const msg = `Hi, I am ${profile?.full_name ?? ""} (${profile?.mobile ?? ""}). My goal is ${goalTitle}. I am interested in the ${planName(plan) ?? "membership"} plan.`;

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-10">
      <Progress value={(step / 4) * 100} aria-label={`Step ${step} of 4`} className="mb-8" />
      {step === 1 && (<>
        <h1 className="text-4xl font-bold">What is your fitness goal?</h1>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GOALS.map((g) => (
            <button key={g.id} onClick={() => { setGoal(g.id); setStep(2); }} className={cn("card-lift flex items-start gap-4 rounded-2xl border border-border bg-card p-5 text-left", goal === g.id && "ring-2 ring-primary")}>
              <Icon name={g.icon} className="size-8 shrink-0 text-primary" />
              <span><span className="block font-semibold">{g.title}</span><span className="text-sm text-muted-foreground">{g.desc}</span></span>
            </button>
          ))}
        </div>
      </>)}
      {step === 2 && (<>
        <h1 className="text-4xl font-bold">A bit more about you</h1>
        {[["Experience level", EXPERIENCE, exp, setExp], ["Preferred time", TIMES, time, setTime]].map(([label, opts, val, set]) => (
          <div key={label as string} className="mt-6">
            <p className="mb-2 font-medium">{label as string} <span className="text-muted-foreground">(optional)</span></p>
            <div className="flex flex-wrap gap-2">
              {(opts as string[]).map((o) => <Button key={o} variant={val === o ? "default" : "outline"} onClick={() => (set as (v: string) => void)(o)}>{o}</Button>)}
            </div>
          </div>
        ))}
        <div className="mt-8 flex gap-3"><Button variant="ghost" onClick={() => setStep(1)}>Back</Button><Button className="bg-gradient-primary text-primary-foreground" onClick={() => setStep(3)}>Continue</Button></div>
      </>)}
      {step === 3 && (<>
        <h1 className="mb-8 text-4xl font-bold">Choose your membership</h1>
        <PriceCards onSelect={(p) => void save(p)} cta="Choose" recommended={recommendedPlanId(goal)} />
        <Button variant="ghost" className="mt-6" onClick={() => void save(null)}>Skip for now</Button>
      </>)}
      {step === 4 && (
        <div className="py-16 text-center">
          <h1 className="text-4xl font-bold">You are set!</h1>
          <p className="mt-3 text-muted-foreground">Visit the gym or call {GYM.phoneDisplay}.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild className="bg-whatsapp text-background"><a href={`${GYM.whatsapp}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-5" /> Message on WhatsApp</a></Button>
            <Button variant="outline" onClick={() => navigate({ to: "/" })}>Go to home</Button>
          </div>
        </div>
      )}
    </main>
  );
}
