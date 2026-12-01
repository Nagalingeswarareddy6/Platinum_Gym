import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GYM } from "@/config/gym";
import heroImg from "@/assets/gym-page-background.png";

const STATS: [string, string][] = [
  ["All are welcome", "A unisex training space"],
  ["7 days a week", "Morning or evening hours"],
  ["₹2,000", "One-month membership"],
  ["₹200", "Single-day pass"],
];

type Props = {
  session: boolean;
  firstName?: string | undefined;
  onJoin: () => void;
};

export function Hero({ session, firstName, onJoin }: Props) {
  return (
    <section className="relative isolate flex min-h-[min(92svh,900px)] items-center overflow-hidden px-4 pb-16 pt-28 sm:pb-20">
      <img
        src={heroImg}
        alt="Dark Platinum Gym floor with free weights and a No Pain No Gain mural"
        width={1365}
        height={768}
        fetchPriority="high"
        className="absolute inset-0 -z-10 size-full object-cover object-center"
      />
      <div aria-hidden className="hero-scrim absolute inset-0 -z-10" />

      <div className="mx-auto w-full max-w-6xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur">
          <MapPin className="size-4 text-primary" aria-hidden="true" />
          Proddatur, Andhra Pradesh
        </span>
        <h1 className="mt-7 max-w-3xl text-5xl font-bold leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl">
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
        <p className="mt-6 max-w-xl text-base leading-7 text-white/85 [text-shadow:0_1px_18px_rgba(0,0,0,0.85)] sm:text-lg">
          Modern equipment, friendly coaching, and flexible plans. Find your pace and build strength
          at Platinum Gym.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {!session && (
            <Button
              size="lg"
              className="bg-gradient-primary text-primary-foreground shadow-glow sm:min-w-52"
              onClick={onJoin}
            >
              Start your membership <ArrowRight />
            </Button>
          )}
          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-white/25 bg-black/35 text-white backdrop-blur hover:bg-white/10 hover:text-white sm:min-w-40"
          >
            <a href={`tel:${GYM.phoneTel}`}>
              <Phone /> Call {GYM.phoneDisplay}
            </a>
          </Button>
        </div>

        <dl className="mt-14 grid max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-black/45 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map(([k, v]) => (
            <div
              key={k}
              className="border-b border-white/10 px-5 py-4 last:border-b-0 sm:even:border-l sm:[&:nth-child(n+3)]:border-b-0 lg:border-b-0 lg:border-l lg:first:border-l-0"
            >
              <dt className="font-display text-xl font-bold sm:text-2xl">{k}</dt>
              <dd className="mt-1 text-sm text-white/65">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
