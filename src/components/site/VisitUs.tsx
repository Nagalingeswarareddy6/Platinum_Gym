import { Instagram, MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GYM } from "@/config/gym";
import { Reveal } from "./Reveal";

export function VisitUs({ id = "visit" }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-24 px-4 py-24 sm:py-28">
      <Reveal className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <span className="eyebrow">06 / Find us</span>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl lg:text-6xl">
            Your next <span className="text-gradient">session</span>
          </h2>
          <p className="mt-4 max-w-md leading-7 text-muted-foreground">
            Stop by the gym or give us a call. We’ll help you find a plan that fits your goals.
          </p>
          <p className="mt-6 flex gap-3 text-muted-foreground">
            <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
            {GYM.address}
          </p>
          <a
            href={`tel:${GYM.phoneTel}`}
            className="mt-4 inline-flex items-center gap-3 text-lg font-semibold transition-colors hover:text-primary"
          >
            <Phone className="size-5 shrink-0 text-primary" /> {GYM.phoneDisplay}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="bg-gradient-primary text-primary-foreground shadow-glow">
              <a href={GYM.directions} target="_blank" rel="noopener noreferrer">
                <Navigation /> Get Directions
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={GYM.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram /> Instagram
              </a>
            </Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-card p-1.5 shadow-2xl">
          <iframe
            title="Map to Platinum Gym Unisex"
            src={GYM.mapEmbed}
            className="h-80 w-full rounded-xl sm:h-[26rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Reveal>
    </section>
  );
}
