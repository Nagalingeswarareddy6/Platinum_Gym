import heroImg from "@/assets/gym-page-background.png";

/** Dim gym photo fixed behind the whole first page. */
export function PageBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <img
        src={heroImg}
        alt=""
        className="size-full object-cover object-center opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/60 to-background" />
    </div>
  );
}
