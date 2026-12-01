import { HOURS, PLANS, type Plan } from "@/config/gym";

export function perMonth(plan: Plan): number | null {
  if (!plan.months || plan.months < 2) return null;
  return Math.round(plan.price / plan.months);
}

export function formatINR(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

/** Indian mobile: 10 digits starting 6-9, optional +91/91/0 prefix. Returns +91XXXXXXXXXX or null. */
export function normalizeMobile(input: string): string | null {
  const d = input.replace(/[\s-]/g, "").replace(/^\+?91(?=\d{10}$)/, "").replace(/^0(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(d) ? `+91${d}` : null;
}

export function isValidPassword(p: string) {
  return p.length >= 8 && /[A-Za-z]/.test(p) && /\d/.test(p);
}

export function passwordStrength(p: string): 0 | 1 | 2 | 3 {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[A-Za-z]/.test(p) && /\d/.test(p)) s++;
  if (p.length >= 12 || /[^A-Za-z0-9]/.test(p)) s++;
  return s as 0 | 1 | 2 | 3;
}

const LONG_GOALS = ["weight_loss", "weight_gain", "muscle"];
export function recommendedPlanId(goal: string | null | undefined): string {
  return goal && LONG_GOALS.includes(goal) ? "3m" : "1m";
}

export function planName(id: string | null | undefined) {
  return PLANS.find((p) => p.id === id)?.name ?? null;
}

/** Current day index and minutes in India time. */
export function istNow(date = new Date()) {
  const ist = new Date(date.getTime() + (date.getTimezoneOffset() + 330) * 60000);
  return { day: ist.getDay(), minutes: ist.getHours() * 60 + ist.getMinutes() };
}

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};

export function isOpenAt(day: number, minutes: number) {
  return (HOURS[day]?.slots ?? []).some(([a, b]) => minutes >= toMin(a) && minutes < toMin(b));
}

export function fmtTime(t: string) {
  const m = toMin(t);
  const h = Math.floor(m / 60), mm = m % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${mm ? ":" + String(mm).padStart(2, "0") : ""} ${h < 12 ? "AM" : "PM"}`;
}

export function bmi(heightCm: number, weightKg: number) {
  if (!heightCm || !weightKg) return null;
  const v = weightKg / (heightCm / 100) ** 2;
  const category = v < 18.5 ? "Underweight" : v < 25 ? "Normal" : v < 30 ? "Overweight" : "Obese";
  return { value: Math.round(v * 10) / 10, category };
}

export function safeRedirect(p: unknown): string | null {
  return typeof p === "string" && p.startsWith("/") && !p.startsWith("//") ? p : null;
}
