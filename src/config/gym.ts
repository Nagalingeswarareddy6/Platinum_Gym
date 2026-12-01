// Edit gym content here: prices, hours, programs, FAQ, trainers.
export const GYM = {
  name: "Platinum Gym Unisex",
  address:
    "More up stairs, Yerraguntla Rd, Nadimpalli, Proddatur, Modamidipalle, Andhra Pradesh 516360",
  phoneDisplay: "+91 7337098822",
  phoneTel: "+917337098822",
  whatsapp: "https://wa.me/917337098822",
  directions:
    "https://www.google.com/maps/dir//Platinum+gym+unisex+proddatur,+More+up+stairs,+Yerraguntla+Rd,+Nadimpalli,+Proddatur,+Modamidipalle,+Andhra+Pradesh+516360/@14.7429715,78.5660741,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bb479c741878dbf:0x87e4a9c84292b0aa!2m2!1d78.561831!2d14.7401147",
  instagram:
    "https://www.google.com/goto?url=CAESbAHEIkXXyuU-zrFvK0fJkRzoiHuJoc22J-vluhbT7QWx7vhCsalhNUoFW5aCmGqDcM-7P5PpvLz2Ot4rRF6891246pd0vWTvfoCVnozgcKl_dpG0O-wdXPX--kML1e394tQMWT7f0vue0gGp8w&gsessionid=V_EzWIKoEKZUSFotX9J5RH1faG6P3kp22DQAOQeHLVTVcu_fh2kipA",
  mapEmbed: "https://www.google.com/maps?q=14.7401147,78.561831&z=16&output=embed",
};

export const ADMISSION_FEE = 1500;

export type Plan = { id: string; name: string; price: number; months: number | null; detail?: string; badge?: string };

export const PLANS: Plan[] = [
  { id: "day", name: "Per day", price: 200, months: null },
  { id: "1m", name: "1 month", price: 2000, months: 1 },
  { id: "3m", name: "3 months", price: 5000, months: 3, badge: "Popular" },
  { id: "pt", name: "Personal Training", price: 8000, months: null, detail: "Personal training fee" },
  { id: "12m", name: "1 year", price: 15000, months: 12, badge: "Best value" },
];

// [open, close] in 24h "HH:MM", gym local time (IST). Index 0 = Sunday.
export const HOURS: { day: string; slots: [string, string][] }[] = [
  { day: "Sunday", slots: [["05:30", "12:00"]] },
  { day: "Monday", slots: [["17:30", "21:30"]] },
  { day: "Tuesday", slots: [["05:30", "12:00"], ["17:30", "21:30"]] },
  { day: "Wednesday", slots: [["05:30", "12:00"], ["17:30", "21:30"]] },
  { day: "Thursday", slots: [["05:30", "21:30"]] },
  { day: "Friday", slots: [["05:30", "12:00"], ["17:30", "21:30"]] },
  { day: "Saturday", slots: [["05:30", "12:00"], ["17:30", "21:30"]] },
];

export const GOALS = [
  { id: "weight_loss", title: "Weight Loss", desc: "Burn fat and feel lighter", icon: "Flame" },
  { id: "weight_gain", title: "Weight Gain", desc: "Build healthy mass", icon: "Utensils" },
  { id: "muscle", title: "Muscle Building", desc: "Grow size and definition", icon: "Dumbbell" },
  { id: "strength", title: "Strength Training", desc: "Lift heavier, get stronger", icon: "Weight" },
  { id: "cardio", title: "Cardio & Stamina", desc: "Boost endurance and heart health", icon: "HeartPulse" },
  { id: "general", title: "General Fitness", desc: "Stay active and healthy", icon: "Activity" },
  { id: "personal", title: "Personal Training", desc: "One-on-one guidance", icon: "UserCheck" },
] as const;

export const EXPERIENCE = ["Beginner", "Intermediate", "Advanced"];
export const TIMES = ["Morning", "Evening"];

export const PROGRAMS = [
  { id: "weights", title: "Weight Training", desc: "Free weights and machines for every level.", icon: "Dumbbell", goals: ["muscle", "strength", "weight_gain"] },
  { id: "cardio", title: "Cardio", desc: "Treadmills, cycles and stamina sessions.", icon: "HeartPulse", goals: ["cardio", "general"] },
  { id: "weight_loss", title: "Weight Loss", desc: "Fat-burning routines with diet tips.", icon: "Flame", goals: ["weight_loss"] },
  { id: "pt", title: "Personal Training", desc: "Guided one-on-one coaching.", icon: "UserCheck", goals: ["personal"] },
];

export const TRAINERS = [
  { name: "Trainer name (placeholder)", role: "Strength coach" },
  { name: "Trainer name (placeholder)", role: "Cardio & weight loss" },
  { name: "Trainer name (placeholder)", role: "Personal training" },
];

export const TESTIMONIALS = [
  { name: "Member (placeholder)", text: "Placeholder review. Replace with a real member quote." },
  { name: "Member (placeholder)", text: "Placeholder review. Replace with a real member quote." },
  { name: "Member (placeholder)", text: "Placeholder review. Replace with a real member quote." },
];

export const FAQ = [
  { q: "Is the gym for both men and women?", a: "Yes, Platinum Gym is a unisex gym." },
  { q: "Is there an admission fee?", a: "A one-time admission fee of ₹1,500 applies for new members." },
  { q: "Can I try for a single day?", a: "Yes, a per-day pass is ₹200." },
  { q: "How do I join?", a: "Visit the gym or call +91 7337098822 to complete your membership." },
];
