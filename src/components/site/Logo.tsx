import { Link } from "@tanstack/react-router";
import logoImg from "@/assets/platinum-gym-neon-logo.png";

export function Logo({ className = "h-11 w-auto sm:h-12" }: { className?: string }) {
  return (
    <Link to="/" aria-label="Platinum Gym home" className="inline-flex shrink-0 items-center">
      <img
        src={logoImg}
        alt="Platinum Gym Unisex"
        className={`${className} max-w-[180px] object-contain sm:max-w-[220px]`}
      />
    </Link>
  );
}
