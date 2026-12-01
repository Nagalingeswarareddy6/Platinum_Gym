import { HOURS } from "@/config/gym";
import { fmtTime, isOpenAt, istNow } from "@/lib/gym-rules";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const slots = (s: [string, string][]) =>
  s.map(([a, b]) => `${fmtTime(a)} – ${fmtTime(b)}`).join(" & ");

export function Hours() {
  const now = istNow();
  const open = isOpenAt(now.day, now.minutes);
  const today = HOURS[now.day];

  return (
    <section id="hours" className="scroll-mt-24 px-4 py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <span className="eyebrow">03 / Hours</span>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl lg:text-6xl">
            Open when <span className="text-gradient">you are</span>
          </h2>
          <p className="mt-4 max-w-sm leading-7 text-muted-foreground">
            Early mornings and evenings, seven days a week. Sundays run mornings only.
          </p>
          <div
            className={cn(
              "mt-8 inline-flex items-center gap-3 rounded-full border px-4 py-2.5 text-sm font-semibold",
              open
                ? "border-success/40 bg-success/10 text-success"
                : "border-border bg-card/80 text-muted-foreground",
            )}
            aria-live="polite"
          >
            <span
              className={cn("size-2 rounded-full", open ? "bg-success" : "bg-muted-foreground")}
              aria-hidden="true"
            />
            {open ? "Open now" : "Closed now"}
            <span className="text-muted-foreground">·</span>
            <span className="font-normal">{today ? slots(today.slots) : "Closed today"}</span>
          </div>
        </Reveal>

        <Reveal className="glass overflow-hidden rounded-2xl">
          <ul className="divide-y divide-border">
            {HOURS.map((h, i) => (
              <li
                key={h.day}
                className={cn(
                  "flex items-center justify-between gap-4 px-5 py-4 sm:px-6",
                  i === now.day && "bg-accent/70",
                )}
              >
                <span className={cn("font-display text-lg", i === now.day && "text-primary")}>
                  {h.day}
                </span>
                <span className="text-right text-sm text-muted-foreground">{slots(h.slots)}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
