import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { AuthShell, FieldError } from "@/components/site/AuthShell";
import { OtpBoxes, useCountdown } from "@/components/site/OtpBoxes";
import { supabase } from "@/integrations/supabase/client";
import { PHONE_SKIP_KEY, useAuth } from "@/hooks/use-auth";
import { PLAN_KEY, useAfterAuth } from "@/hooks/use-after-auth";
import { checkMobileAvailable, syncMyVerification } from "@/lib/auth.functions";
import { isValidPassword, normalizeMobile, passwordStrength } from "@/lib/gym-rules";
import { PLANS } from "@/config/gym";
import { cn } from "@/lib/utils";

type Search = { step?: number; email?: string; plan?: string };

export const Route = createFileRoute("/signup")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    ...(Number(s["step"]) ? { step: Number(s["step"]) } : {}),
    ...(typeof s["email"] === "string" ? { email: s["email"] } : {}),
    ...(typeof s["plan"] === "string" ? { plan: s["plan"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Sign Up – Platinum Gym Unisex" },
      { name: "description", content: "Create your Platinum Gym account in Proddatur." },
      { property: "og:title", content: "Sign Up – Platinum Gym Unisex" },
      { property: "og:description", content: "Create your Platinum Gym account in Proddatur." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignupPage,
});

const STRENGTH = ["Too weak", "Weak", "Good", "Strong"];

function SignupPage() {
  const search = Route.useSearch();
  const { session, profile, loading } = useAuth();
  const [step, setStep] = useState<1 | 2 | 3>(search.email ? 2 : 1);
  const [email, setEmail] = useState(search.email ?? "");

  useEffect(() => {
    if (search.plan && PLANS.some((p) => p.id === search.plan)) sessionStorage.setItem(PLAN_KEY, search.plan);
  }, [search.plan]);

  useEffect(() => {
    if (!loading && session) setStep(3);
  }, [loading, session]);

  const titles = { 1: "Your details", 2: "Verify email", 3: "Verify mobile" } as const;

  return (
    <AuthShell title={titles[step]}
      top={
        <div className="mb-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Step {step} of 3</p>
          <Progress value={(step / 3) * 100} aria-label={`Step ${step} of 3`} />
        </div>
      }>
      {step === 1 && <StepDetails onDone={(e) => { setEmail(e); setStep(2); }} />}
      {step === 2 && <StepEmail email={email} onChange={() => setStep(1)} onDone={() => setStep(3)} />}
      {step === 3 && session && <StepPhone initialMobile={profile?.mobile ?? (session.user.user_metadata["mobile"] as string | undefined) ?? ""} userId={session.user.id} />}
      {step !== 3 && (
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account? <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link>
        </p>
      )}
    </AuthShell>
  );
}

function StepDetails({ onDone }: { onDone: (email: string) => void }) {
  const [f, setF] = useState({ name: "", mobile: "", email: "", password: "", confirm: "" });
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const checkMobile = useServerFn(checkMobileAvailable);
  const strength = passwordStrength(f.password);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (f.name.trim().length < 2) err["name"] = "Enter your full name (at least 2 characters).";
    const mobile = normalizeMobile(f.mobile);
    if (!mobile) err["mobile"] = "Enter a valid 10-digit Indian mobile number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) err["email"] = "Enter a valid email address.";
    if (!isValidPassword(f.password)) err["password"] = "At least 8 characters with a letter and a number.";
    if (f.confirm !== f.password) err["confirm"] = "Passwords do not match.";
    setErrors(err);
    if (Object.keys(err).length || !mobile) return;
    setBusy(true);
    try {
      const { available } = await checkMobile({ data: { mobile } });
      if (!available) { setErrors({ mobile: "This mobile number is already registered. Try signing in." }); return; }
      const email = f.email.trim().toLowerCase();
      const { data, error } = await supabase.auth.signUp({
        email, password: f.password,
        options: { emailRedirectTo: window.location.origin, data: { full_name: f.name.trim(), mobile } },
      });
      if (error) throw error;
      if (data.user && data.user.identities?.length === 0) { setErrors({ email: "This email is already registered. Try signing in." }); return; }
      toast.success("We sent a 6-digit code to your email.");
      onDone(email);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not create account.");
    } finally { setBusy(false); }
  }

  const field = (k: keyof typeof f, label: string, props: React.ComponentProps<typeof Input>) => (
    <div>
      <Label htmlFor={k}>{label}</Label>
      <Input id={k} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]} aria-describedby={`${k}-err`} className="mt-1.5" {...props} />
      <FieldError id={`${k}-err`} msg={errors[k]} />
    </div>
  );

  return (
    <form onSubmit={submit} className="grid gap-4" noValidate>
      {field("name", "Full name", { autoComplete: "name" })}
      {field("mobile", "Mobile number", { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "98765 43210" })}
      {field("email", "Email", { type: "email", autoComplete: "email" })}
      <div>
        <Label htmlFor="password">Password</Label>
        <div className="relative mt-1.5">
          <Input id="password" type={show ? "text" : "password"} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} autoComplete="new-password" aria-invalid={!!errors["password"]} aria-describedby="password-err" className="pr-10" />
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 grid w-10 place-items-center text-muted-foreground hover:text-foreground">
            {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
        {f.password && (
          <div className="mt-2">
            <div className="flex gap-1" aria-hidden>
              {[1, 2, 3].map((i) => <div key={i} className={cn("h-1.5 flex-1 rounded-full bg-muted", strength >= i && (strength === 1 ? "bg-destructive" : strength === 2 ? "bg-warning" : "bg-success"))} />)}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Strength: {STRENGTH[strength]}</p>
          </div>
        )}
        <FieldError id="password-err" msg={errors["password"]} />
      </div>
      {field("confirm", "Confirm password", { type: show ? "text" : "password", autoComplete: "new-password" })}
      <Button type="submit" disabled={busy} className="mt-2 bg-gradient-primary text-primary-foreground shadow-glow">
        {busy && <Loader2 className="animate-spin" />} Continue
      </Button>
    </form>
  );
}

function StepEmail({ email, onChange, onDone }: { email: string; onChange: () => void; onDone: () => void }) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const cd = useCountdown();
  useEffect(() => { cd.start(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function verify() {
    if (code.length !== 6) return;
    setBusy(true);
    const { error } = await supabase.auth.verifyOtp({ email, token: code, type: "signup" });
    setBusy(false);
    if (error) { toast.error("That code is wrong or expired."); setCode(""); return; }
    toast.success("Email verified!");
    onDone();
  }
  async function resend() {
    const { error } = await supabase.auth.resend({ type: "signup", email, options: { emailRedirectTo: window.location.origin } });
    if (error) toast.error(error.message); else { toast.success("New code sent."); cd.start(); }
  }

  return (
    <div className="grid gap-5">
      <p className="text-sm text-muted-foreground">Enter the 6-digit code sent to <span className="font-medium text-foreground">{email}</span>. If your email has a link instead, tap it and then sign in.</p>
      <OtpBoxes value={code} onChange={setCode} label="Email verification code" />
      <Button onClick={verify} disabled={busy || code.length !== 6} className="bg-gradient-primary text-primary-foreground">{busy && <Loader2 className="animate-spin" />} Verify</Button>
      <div className="flex items-center justify-between text-sm">
        <button type="button" onClick={onChange} className="text-primary hover:underline">Change email</button>
        <button type="button" onClick={resend} disabled={cd.left > 0} className="text-primary hover:underline disabled:text-muted-foreground disabled:no-underline">
          {cd.left > 0 ? `Resend in ${cd.left}s` : "Resend code"}
        </button>
      </div>
    </div>
  );
}

function StepPhone({ initialMobile, userId }: { initialMobile: string; userId: string }) {
  const afterAuth = useAfterAuth();
  const sync = useServerFn(syncMyVerification);
  const checkMobile = useServerFn(checkMobileAvailable);
  const [mobileInput, setMobileInput] = useState(initialMobile.replace(/^\+91/, ""));
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [smsFailed, setSmsFailed] = useState(false);
  const [wrong, setWrong] = useState(0);
  const [lockedUntil, setLockedUntil] = useState(0);
  const cd = useCountdown();

  async function send() {
    const m = normalizeMobile(mobileInput);
    if (!m) { toast.error("Enter a valid 10-digit Indian mobile number."); return; }
    setBusy(true);
    try {
      if (m !== initialMobile) {
        const { available } = await checkMobile({ data: { mobile: m } });
        if (!available) { toast.error("This mobile number is already registered."); return; }
      }
      const { error } = await supabase.auth.updateUser({ phone: m });
      if (error) { setSmsFailed(true); toast.error("We couldn't send the SMS right now."); return; }
      setSentTo(m); cd.start(); toast.success("SMS code sent.");
    } finally { setBusy(false); }
  }
  async function verify() {
    if (!sentTo || code.length !== 6) return;
    if (Date.now() < lockedUntil) { toast.error("Too many attempts. Please wait a few minutes."); return; }
    setBusy(true);
    const { error } = await supabase.auth.verifyOtp({ phone: sentTo, token: code, type: "phone_change" });
    setBusy(false);
    if (error) {
      const n = wrong + 1; setWrong(n); setCode("");
      if (n >= 5) { setLockedUntil(Date.now() + 5 * 60_000); setWrong(0); toast.error("Too many wrong codes. Try again in 5 minutes."); }
      else toast.error(`Wrong code. ${5 - n} attempts left.`);
      return;
    }
    await sync();
    toast.success("Mobile verified!");
    await afterAuth();
  }
  async function skip() {
    localStorage.setItem(PHONE_SKIP_KEY, userId);
    await afterAuth();
  }

  if (!sentTo) {
    return (
      <div className="grid gap-4">
        <p className="text-sm text-muted-foreground">We'll text a 6-digit code to confirm your number.</p>
        <div>
          <Label htmlFor="mobile">Mobile number</Label>
          <div className="mt-1.5 flex">
            <span className="grid place-items-center rounded-l-md border border-r-0 border-input px-3 text-sm text-muted-foreground">+91</span>
            <Input id="mobile" type="tel" inputMode="numeric" value={mobileInput} onChange={(e) => setMobileInput(e.target.value)} className="rounded-l-none" />
          </div>
        </div>
        <Button onClick={send} disabled={busy} className="bg-gradient-primary text-primary-foreground">{busy && <Loader2 className="animate-spin" />} Send code</Button>
        {smsFailed && <p className="text-sm text-muted-foreground">SMS verification isn't available at the moment. You can skip this and verify later from your profile.</p>}
        <button type="button" onClick={skip} className="text-sm text-muted-foreground hover:text-foreground hover:underline">Skip for now</button>
      </div>
    );
  }
  return (
    <div className="grid gap-5">
      <p className="text-sm text-muted-foreground">Enter the code sent to <span className="font-medium text-foreground">{sentTo}</span>.</p>
      <OtpBoxes value={code} onChange={setCode} label="SMS verification code" />
      <Button onClick={verify} disabled={busy || code.length !== 6} className="bg-gradient-primary text-primary-foreground">{busy && <Loader2 className="animate-spin" />} Verify</Button>
      <div className="flex items-center justify-between text-sm">
        <button type="button" onClick={() => { setSentTo(null); setCode(""); }} className="text-primary hover:underline">Change number</button>
        <button type="button" onClick={send} disabled={cd.left > 0} className="text-primary hover:underline disabled:text-muted-foreground disabled:no-underline">
          {cd.left > 0 ? `Resend in ${cd.left}s` : "Resend code"}
        </button>
      </div>
    </div>
  );
}
