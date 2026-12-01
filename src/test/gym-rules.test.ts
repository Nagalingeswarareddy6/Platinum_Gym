import { describe, expect, it } from "vitest";
import { PLANS } from "@/config/gym";
import { bmi, isOpenAt, normalizeMobile, perMonth, isValidPassword, recommendedPlanId } from "@/lib/gym-rules";

const plan = (id: string) => PLANS.find((p) => p.id === id)!;

describe("gym rules", () => {
  it("per-month cost of multi-month plans", () => {
    expect(perMonth(plan("3m"))).toBe(1667);
    expect(perMonth(plan("pt"))).toBeNull();
    expect(perMonth(plan("12m"))).toBe(1250);
    expect(perMonth(plan("1m"))).toBeNull();
  });
  it("normalizes Indian mobiles", () => {
    expect(normalizeMobile("9876543210")).toBe("+919876543210");
    expect(normalizeMobile("+91 98765 43210")).toBe("+919876543210");
    expect(normalizeMobile("5876543210")).toBeNull();
    expect(normalizeMobile("98765")).toBeNull();
  });
  it("password needs 8 chars, a letter and a number", () => {
    expect(isValidPassword("abcdefg1")).toBe(true);
    expect(isValidPassword("abcdefgh")).toBe(false);
    expect(isValidPassword("abc1")).toBe(false);
  });
  it("opening hours", () => {
    expect(isOpenAt(1, 6 * 60)).toBe(false); // Monday morning closed
    expect(isOpenAt(1, 18 * 60)).toBe(true);
    expect(isOpenAt(4, 14 * 60)).toBe(true); // Thursday all day
    expect(isOpenAt(0, 18 * 60)).toBe(false); // Sunday evening closed
  });
  it("bmi categories", () => {
    expect(bmi(170, 50)?.category).toBe("Underweight");
    expect(bmi(170, 65)?.category).toBe("Normal");
    expect(bmi(170, 80)?.category).toBe("Overweight");
    expect(bmi(170, 95)?.category).toBe("Obese");
  });
  it("recommends 3 months for long goals", () => {
    expect(recommendedPlanId("weight_loss")).toBe("3m");
    expect(recommendedPlanId("cardio")).toBe("1m");
  });
});
