import { Instagram, MapPin, Phone } from "lucide-react";
import { GYM } from "@/config/gym";
import logoImg from "@/assets/platinum-gym-neon-logo.png";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 pb-24">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <img src={logoImg} alt="Platinum Gym Unisex" className="h-16 w-auto max-w-[240px] object-contain" />
        <div className="mt-6 grid gap-4 text-sm text-muted-foreground sm:grid-cols-3">
          <p>© {new Date().getFullYear()} {GYM.name}. All rights reserved.</p>
          <a href={`tel:${GYM.phoneTel}`} className="flex items-center gap-2 hover:text-foreground"><Phone className="size-4 shrink-0" /> {GYM.phoneDisplay}</a>
          <a href={GYM.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-foreground"><Instagram className="size-4 shrink-0" /> Instagram</a>
          <p className="flex gap-2 sm:col-span-3"><MapPin className="mt-0.5 size-4 shrink-0" /> {GYM.address}</p>
        </div>
      </div>
    </footer>
  );
}
