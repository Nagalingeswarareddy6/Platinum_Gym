import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GYM } from "@/config/gym";
import heroImg from "@/assets/gym-top-background.png";

const STATS: [string, string][] = [
  ["Unisex", "Men & women train here"],
  ["7 days", "Morning & evening slots"],
  ["₹2,000", "Starting monthly price"],
  ["₹200", "Single-day pass"],
];

type Props = {
  session: boolean;
  firstName?: string | undefined;
  onJoin: () => void;
};

export function Hero({ session, firstName, onJoin }: Props) {
  return (
    <section className="relative isolate flex min-h-[min(92svh,900px)] items-center overflow-hidden px-4 pb-20 pt-28">
      <img
        src={heroImg}
        alt="Platinum Gym Unisex premium fitness emblem"
        width={1024}
        height={1024}
        fetchPriority="high"
        className="absolute inset-0 -z-10 size-full object-cover object-center"
      />
      <div aria-hidden className="hero-scrim absolute inset-0 -z-10" />

      <div className="mx-auto w-full max-w-5xl">
        <span className="eyebrow">Unisex · Proddatur</span>
        <h1 className="mt-7 max-w-3xl text-5xl font-bold leading-[1.04] sm:text-7xl lg:text-8xl">
          {session ? (
            <>
              Welcome back, <span className="text-gradient">{firstName ?? "member"}</span>
            </>
          ) : (
            <>
              Train hard.
              <br />
              <span className="text-gradient">Get stronger.</span>
            </>
          )}
        </h1>
        <p className="mt-6 max-w-xl text-lg font-medium text-foreground [text-shadow:0_1px_18px_rgba(0,0,0,0.7)]">
          Modern equipment, friendly coaching and flexible plans for men and women in Proddatur.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          {!session && (
            <Button size="lg" className="bg-gradient-primary text-primary-foreground shadow-glow" onClick={onJoin}>
              Start membership <ArrowRight />
            </Button>
          )}
          <Button size="lg" variant="outline" asChild className="border-foreground/40 bg-background/85 backdrop-blur">
            <a href={`tel:${GYM.phoneTel}`}>
              <Phone /> Call {GYM.phoneDisplay}
            </a>
          </Button>
        </div>

        <dl className="glass mt-16 grid gap-px overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map(([k, v]) => (
            <div key={k} className="px-5 py-6">
              <dt className="font-display text-2xl font-bold">{k}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
