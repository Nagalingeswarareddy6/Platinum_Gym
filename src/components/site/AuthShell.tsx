import type { ReactNode } from "react";
import { Logo } from "./Logo";

export function AuthShell({ title, subtitle, children, top }: { title: string; subtitle?: string; children: ReactNode; top?: ReactNode }) {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-4 py-10">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center"><Logo /></div>
        <div className="rounded-2xl border border-border bg-card/80 p-6 shadow-glow backdrop-blur sm:p-8">
          {top}
          <h1 className="text-3xl font-bold">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </main>
  );
}

export function FieldError({ id, msg }: { id: string; msg?: string | undefined }) {
  if (!msg) return null;
  return <p id={id} role="alert" className="mt-1 text-sm text-destructive">{msg}</p>;
}
