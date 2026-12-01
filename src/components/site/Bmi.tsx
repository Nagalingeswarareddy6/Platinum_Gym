import { useState } from "react";
import { bmi } from "@/lib/gym-rules";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const SCALE = ["Underweight", "Normal", "Overweight", "Obese"] as const;

export function Bmi() {
  const [h, setH] = useState("");
  const [w, setW] = useState("");
  const r = bmi(Number(h), Number(w));

  return (
    <section id="bmi" className="scroll-mt-24 px-4 py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <span className="eyebrow">04 / BMI</span>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl lg:text-6xl">
            Check your <span className="text-gradient">starting point</span>
          </h2>
          <p className="mt-4 max-w-md leading-7 text-muted-foreground">
            A quick body-mass check before you pick a plan. It is a guide, not a diagnosis.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm text-muted-foreground">Height (cm)</span>
              <input
                type="number"
                inputMode="decimal"
                min={80}
                max={250}
                value={h}
                onChange={(e) => setH(e.target.value)}
                placeholder="170"
                className="mt-2 w-full rounded-xl border border-input bg-secondary px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
            <label className="block">
              <span className="text-sm text-muted-foreground">Weight (kg)</span>
              <input
                type="number"
                inputMode="decimal"
                min={25}
                max={250}
                value={w}
                onChange={(e) => setW(e.target.value)}
                placeholder="65"
                className="mt-2 w-full rounded-xl border border-input bg-secondary px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
          </div>
        </Reveal>

        <Reveal className="glass rounded-2xl p-6 sm:p-8">
          <p className="text-sm font-medium text-muted-foreground">Your BMI</p>
          <p className="mt-2 font-display text-6xl font-bold">
            {r ? r.value : "—"}
            {r && (
              <span className="ml-3 align-middle text-lg font-semibold text-gradient">
                {r.category}
              </span>
            )}
          </p>
          <div className="mt-6 flex gap-1">
            {SCALE.map((c) => (
              <span
                key={c}
                className={cn(
                  "flex-1 rounded-md py-2 text-center text-[11px] font-semibold uppercase tracking-wide transition-colors",
                  r?.category === c
                    ? "bg-gradient-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground",
                )}
              >
                {c}
              </span>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted-foreground">
            {r
              ? "Bring this number to the gym and we will map a plan around it."
              : "Enter height and weight to see your range."}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
