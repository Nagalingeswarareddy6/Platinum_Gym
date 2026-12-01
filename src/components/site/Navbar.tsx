import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Menu, X, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { Logo } from "./Logo";

const MEMBER_LINKS = [
  ["Programs", "programs"],
  ["Plans", "plans"],
  ["Hours", "hours"],
  ["BMI", "bmi"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
] as const;

export function initials(name: string | null | undefined) {
  return (
    (name ?? "?")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join("") || "?"
  );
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
    <header className="sticky top-0 z-40 border-b border-white/10 bg-background/85 backdrop-blur-2xl">
      <nav
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6"
        aria-label="Main"
      >
        <Logo />
        {session ? (
          <>
            <ul className="hidden items-center gap-7 lg:flex">
              {MEMBER_LINKS.map(([label, id]) => (
                <li key={id}>
                  <Link
                    to="/"
                    hash={id}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger
                  aria-label="Profile menu"
                  className="grid size-10 place-items-center rounded-full bg-gradient-primary font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {initials(profile?.full_name)}
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  <DropdownMenuLabel className="truncate">
                    {profile?.full_name ?? "Member"}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => navigate({ to: "/profile" })}>
                    <User /> My Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={signOut}>
                    <LogOut /> Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen(!open)}
              >
                {open ? <X /> : <Menu />}
              </Button>
            </div>
          </>
        ) : (
          <>
            <ul className="hidden items-center gap-7 lg:flex">
              {MEMBER_LINKS.map(([label, id]) => (
                <li key={id}>
                  <Link
                    to="/"
                    hash={id}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="hidden items-center gap-2 lg:flex">
              <Button asChild variant="ghost">
                <Link to="/login">Sign In</Link>
              </Button>
              <Button asChild className="bg-gradient-primary text-primary-foreground shadow-glow">
                <Link to="/signup">Sign Up</Link>
              </Button>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </>
        )}
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-background/95 px-4 py-4 backdrop-blur-2xl lg:hidden">
          {session ? (
            <>
              <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {profile?.full_name ?? "Member"}
              </p>
              <ul className="grid gap-1">
                {MEMBER_LINKS.map(([label, id]) => (
                  <li key={id}>
                    <Link
                      to="/"
                      hash={id}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-3">
                <Button asChild variant="outline">
                  <Link to="/profile" onClick={() => setOpen(false)}>
                    My profile
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setOpen(false);
                    void signOut();
                  }}
                >
                  Sign out
                </Button>
              </div>
            </>
          ) : (
            <div className="grid gap-2">
              <ul className="mb-2 grid grid-cols-2 gap-1">
                {MEMBER_LINKS.map(([label, id]) => (
                  <li key={id}>
                    <Link
                      to="/"
                      hash={id}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-2 border-t border-border pt-3">
                <Button asChild variant="outline">
                  <Link to="/login" onClick={() => setOpen(false)}>
                    Sign In
                  </Link>
                </Button>
                <Button asChild className="bg-gradient-primary text-primary-foreground">
                  <Link to="/signup" onClick={() => setOpen(false)}>
                    Join now
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
