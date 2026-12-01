import { Instagram, MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GYM } from "@/config/gym";
import { Reveal } from "./Reveal";

export function VisitUs({ id = "visit" }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-20 px-4 py-20">
      <Reveal className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold sm:text-5xl">Visit <span className="text-gradient">us</span></h2>
          <p className="mt-6 flex gap-3 text-muted-foreground"><MapPin className="mt-0.5 size-5 shrink-0 text-primary" />{GYM.address}</p>
          <a href={`tel:${GYM.phoneTel}`} className="mt-4 flex items-center gap-3 text-lg font-semibold hover:text-primary">
            <Phone className="size-5 shrink-0 text-primary" /> {GYM.phoneDisplay}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="bg-gradient-primary text-primary-foreground shadow-glow">
              <a href={GYM.directions} target="_blank" rel="noopener noreferrer"><Navigation /> Get Directions</a>
            </Button>
            <Button asChild variant="outline">
              <a href={GYM.instagram} target="_blank" rel="noopener noreferrer"><Instagram /> Instagram</a>
            </Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border">
          <iframe title="Map to Platinum Gym Unisex" src={GYM.mapEmbed} className="h-80 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </Reveal>
    </section>
  );
}
