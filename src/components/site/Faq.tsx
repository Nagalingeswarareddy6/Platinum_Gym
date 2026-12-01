import { FAQ } from "@/config/gym";
import { Reveal } from "./Reveal";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <span className="eyebrow">05 / FAQ</span>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl lg:text-6xl">
            Questions, <span className="text-gradient">answered</span>
          </h2>
        </Reveal>
        <Reveal className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-white/10 bg-card/85 backdrop-blur">
          {FAQ.map((f) => (
            <details key={f.q} className="faq-item group px-5 py-5 open:bg-secondary/60 sm:px-7">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden
                  className="faq-marker shrink-0 text-2xl leading-none text-primary"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
