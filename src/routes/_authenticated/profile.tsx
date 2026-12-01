import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { useAuth } from "@/hooks/use-auth";
import { GOALS } from "@/config/gym";
import { planName } from "@/lib/gym-rules";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({ meta: [{ title: "My Profile – Platinum Gym Unisex" }, { name: "description", content: "Your member profile." }, { property: "og:title", content: "My Profile – Platinum Gym Unisex" }, { property: "og:description", content: "Your member profile." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Profile,
});

function Profile() {
  const { profile } = useAuth();
  type Row = [string, string | null | undefined] | [string, string | null | undefined, boolean | undefined];
  const rows: Row[] = [
    ["Name", profile?.full_name], ["Mobile", profile?.mobile, profile?.phone_verified], ["Email", profile?.email, profile?.email_verified],
    ["Goal", GOALS.find((g) => g.id === profile?.goal)?.title], ["Experience", profile?.experience_level], ["Plan", planName(profile?.selected_plan)],
  ];
  return (<>
    <Navbar />
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-4xl font-bold">My Profile</h1>
      <dl className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card">
        {rows.map(([k, v, ver]) => (
          <div key={k} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-2 p-4">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="truncate">{v ?? "—"} {ver !== undefined && <span className={ver ? "text-success" : "text-muted-foreground"}>· {ver ? "Verified" : "Not verified"}</span>}</dd>
          </div>
        ))}
      </dl>
      <Link to="/onboarding" className="mt-4 inline-block text-primary hover:underline">Edit goal & plan</Link>
    </main>
  </>);
}
