import { Instagram, MapPin, Phone } from "lucide-react";
import { GYM } from "@/config/gym";
import logoImg from "@/assets/platinum-gym-neon-logo.png";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background/85 pb-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:py-14">
        <div>
          <img
            src={logoImg}
            alt="Platinum Gym Unisex"
            className="h-14 w-auto max-w-[220px] object-contain"
          />
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
            A welcoming place to train, get stronger, and build a routine that works for you.
          </p>
        </div>
        <nav aria-label="Footer" className="grid content-start gap-3 text-sm">
          <span className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Explore
          </span>
          <a
            href="/#programs"
            className="w-fit text-muted-foreground transition-colors hover:text-foreground"
          >
            Programs
          </a>
          <a
            href="/#plans"
            className="w-fit text-muted-foreground transition-colors hover:text-foreground"
          >
            Membership plans
          </a>
          <a
            href="/#hours"
            className="w-fit text-muted-foreground transition-colors hover:text-foreground"
          >
            Opening hours
          </a>
          <a
            href="/#contact"
            className="w-fit text-muted-foreground transition-colors hover:text-foreground"
          >
            Contact
          </a>
        </nav>
        <div className="grid content-start gap-4 text-sm text-muted-foreground">
          <span className="text-xs font-semibold uppercase tracking-[0.18em]">Get in touch</span>
          <a
            href={`tel:${GYM.phoneTel}`}
            className="flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <Phone className="size-4 shrink-0 text-primary" /> {GYM.phoneDisplay}
          </a>
          <a
            href={GYM.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <Instagram className="size-4 shrink-0 text-primary" /> Instagram
          </a>
          <p className="flex gap-2 leading-6">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" /> {GYM.address}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-muted-foreground sm:px-6">
        © {new Date().getFullYear()} {GYM.name}. All rights reserved.
      </div>
    </footer>
  );
}
