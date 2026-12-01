import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Menu, X, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { Logo } from "./Logo";

const MEMBER_LINKS = [
  ["Programs", "programs"], ["Plans", "plans"], ["Hours", "hours"], ["BMI", "bmi"], ["FAQ", "faq"], ["Contact", "contact"],
] as const;

export function initials(name: string | null | undefined) {
  return (name ?? "?").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("") || "?";
}

export function Navbar() {
  const { session, profile } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const qc = useQueryClient();

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/", replace: true });
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4" aria-label="Main">
        <Logo />
        {session ? (
          <>
            <ul className="hidden items-center gap-6 lg:flex">
              {MEMBER_LINKS.map(([label, id]) => (
                <li key={id}><Link to="/" hash={id} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{label}</Link></li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger aria-label="Profile menu" className="grid size-10 place-items-center rounded-full bg-gradient-primary font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  {initials(profile?.full_name)}
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  <DropdownMenuLabel className="truncate">{profile?.full_name ?? "Member"}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => navigate({ to: "/profile" })}><User /> My Profile</DropdownMenuItem>
                  <DropdownMenuItem onSelect={signOut}><LogOut /> Sign out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
                {open ? <X /> : <Menu />}
              </Button>
            </div>
          </>
        ) : (
          <>
            <ul className="hidden items-center gap-5 lg:flex">
              {MEMBER_LINKS.map(([label, id]) => (
                <li key={id}>
                  <Link to="/" hash={id} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="hidden items-center gap-2 sm:flex">
              <Button asChild variant="ghost"><Link to="/login">Sign In</Link></Button>
              <Button asChild className="bg-gradient-primary text-primary-foreground shadow-glow"><Link to="/signup">Sign Up</Link></Button>
            </div>
            <Button variant="ghost" size="icon" className="sm:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? <X /> : <Menu />}
            </Button>
          </>
        )}
      </nav>
      {open && (
        <div className="border-t border-border px-4 py-4 lg:hidden">
          {session ? (
            <ul className="grid gap-1">
              {MEMBER_LINKS.map(([label, id]) => (
                <li key={id}><Link to="/" hash={id} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-secondary">{label}</Link></li>
              ))}
            </ul>
          ) : (
            <div className="grid gap-2">
              <ul className="mb-2 grid grid-cols-2 gap-1">
                {MEMBER_LINKS.map(([label, id]) => (
                  <li key={id}>
                    <Link
                      to="/"
                      hash={id}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline"><Link to="/login">Sign In</Link></Button>
              <Button asChild className="bg-gradient-primary text-primary-foreground"><Link to="/signup">Sign Up</Link></Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
