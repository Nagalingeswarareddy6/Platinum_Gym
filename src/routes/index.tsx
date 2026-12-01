import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Programs } from "@/components/site/Programs";
import { Band } from "@/components/site/Band";
import { PricingSection } from "@/components/site/Pricing";
import { Hours } from "@/components/site/Hours";
import { Bmi } from "@/components/site/Bmi";
import { Faq } from "@/components/site/Faq";
import { VisitUs } from "@/components/site/VisitUs";
import { PageBackground } from "@/components/site/PageBackground";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Platinum Gym Unisex – Gym in Proddatur" },
      { name: "description", content: "Unisex gym in Proddatur. Train hard. Get stronger. Call +91 7337098822." },
      { property: "og:title", content: "Platinum Gym Unisex – Gym in Proddatur" },
      { property: "og:description", content: "Unisex gym in Proddatur. Train hard. Get stronger." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const { session, profile } = useAuth();

  const join = () => (session ? navigate({ to: "/onboarding" }) : navigate({ to: "/signup" }));
  const pickPlan = (plan: string) =>
    session ? navigate({ to: "/onboarding" }) : navigate({ to: "/signup", search: { plan } });

  return (
    <>
      <PageBackground />
      <Navbar />
      <main id="main-content">
        <Hero session={!!session} firstName={profile?.full_name?.split(" ")[0]} onJoin={join} />
        <Programs />
        <Band signedIn={!!session} onJoin={join} />
        <PricingSection id="plans" onSelect={pickPlan} />
        <Hours />
        <Bmi />
        <Faq />
        <VisitUs id="contact" />
      </main>
      <Footer />
    </>
  );
}
