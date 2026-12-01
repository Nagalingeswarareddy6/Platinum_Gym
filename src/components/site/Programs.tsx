import { PROGRAMS } from "@/config/gym";
import { Reveal } from "./Reveal";
import { Icon } from "./icons";

export function Programs() {
  return (
    <section id="programs" className="scroll-mt-20 px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="eyebrow">01 / Programs</span>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            Pick your <span className="text-gradient">training style</span>
          </h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Four focused tracks under one membership. Change your focus any time with your coach.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((p, i) => (
            <Reveal key={p.id} className="h-full">
              <article className="card-lift glass h-full rounded-2xl p-6">
                <span className="grid size-12 place-items-center rounded-xl bg-accent text-primary">
                  <Icon name={p.icon} className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <span className="mt-6 block font-display text-xs tracking-[0.25em] text-muted-foreground/60">
                  0{i + 1}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
