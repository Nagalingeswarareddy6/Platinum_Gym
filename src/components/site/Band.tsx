import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import bandImg from "@/assets/gym_band.jpg";

export function Band({ signedIn, onJoin }: { signedIn: boolean; onJoin: () => void }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="relative isolate overflow-hidden rounded-3xl border border-border">
        <img
          src={bandImg}
          alt="Chalked hands gripping a loaded barbell on a dark gym floor"
          loading="lazy"
          width={1920}
          height={1088}
          className="absolute inset-0 -z-10 size-full object-cover object-center"
        />
        <div aria-hidden className="band-scrim absolute inset-0 -z-10" />
        <div className="max-w-xl px-6 py-20 sm:px-12 sm:py-28">
          <h2 className="text-4xl font-bold sm:text-5xl">
            Show up. <span className="text-gradient">Lift heavy.</span> Repeat.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Coaching, accountability and a floor that pushes you — from your very first session to your
            heaviest set.
          </p>
          <Button
            size="lg"
            className="mt-8 bg-gradient-primary text-primary-foreground shadow-glow"
            onClick={onJoin}
          >
            {signedIn ? "Continue setup" : "Join Platinum"} <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
