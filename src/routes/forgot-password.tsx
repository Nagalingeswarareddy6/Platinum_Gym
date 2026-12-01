import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell } from "@/components/site/AuthShell";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Forgot Password – Platinum Gym Unisex" },
      { name: "description", content: "Reset your Platinum Gym account password." },
      { property: "og:title", content: "Forgot Password – Platinum Gym Unisex" },
      { property: "og:description", content: "Reset your Platinum Gym account password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { toast.error("Enter a valid email."); return; }
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    setSent(true);
  }
  return (
    <AuthShell title="Forgot password" subtitle="We'll email you a link to set a new password.">
      {sent ? (
        <p className="text-sm text-muted-foreground">If an account exists for <b className="text-foreground">{email}</b>, a reset link is on its way. Check your inbox and spam.</p>
      ) : (
        <form onSubmit={submit} className="grid gap-4" noValidate>
          <div><Label htmlFor="email">Email</Label><Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5" autoComplete="email" /></div>
          <Button type="submit" disabled={busy} className="bg-gradient-primary text-primary-foreground">{busy && <Loader2 className="animate-spin" />} Send reset link</Button>
        </form>
      )}
      <p className="mt-6 text-center text-sm"><Link to="/login" className="text-primary hover:underline">Back to sign in</Link></p>
    </AuthShell>
  );
}
