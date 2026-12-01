import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell } from "@/components/site/AuthShell";
import { supabase } from "@/integrations/supabase/client";
import { isValidPassword } from "@/lib/gym-rules";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Set New Password – Platinum Gym Unisex" },
      { name: "description", content: "Choose a new password for your Platinum Gym account." },
      { property: "og:title", content: "Set New Password – Platinum Gym Unisex" },
      { property: "og:description", content: "Choose a new password for your Platinum Gym account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

function Page() {
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidPassword(pw)) { toast.error("At least 8 characters with a letter and a number."); return; }
    if (pw !== confirm) { toast.error("Passwords do not match."); return; }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) { toast.error("This reset link is invalid or expired. Request a new one."); return; }
    toast.success("Password updated.");
    navigate({ to: "/" });
  }
  return (
    <AuthShell title="Set a new password">
      <form onSubmit={submit} className="grid gap-4" noValidate>
        <div><Label htmlFor="pw">New password</Label><Input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" className="mt-1.5" /></div>
        <div><Label htmlFor="confirm">Confirm password</Label><Input id="confirm" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" className="mt-1.5" /></div>
        <Button type="submit" disabled={busy} className="bg-gradient-primary text-primary-foreground">{busy && <Loader2 className="animate-spin" />} Update password</Button>
      </form>
    </AuthShell>
  );
}
