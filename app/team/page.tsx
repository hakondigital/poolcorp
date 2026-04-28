import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { ContactStrip } from "@/components/layout/ContactStrip";
import { TEAM } from "@/lib/team";

export const metadata: Metadata = {
  title: "Meet Our Team — POOLCORP",
  description:
    "The directly-employed Poolcorp team — Director Gabriel Gallo, Business Development Manager Lenny Gallo, and senior technicians delivering aquatic facility projects across NSW.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        index="05"
        eyebrow="Meet Our Team"
        title="The people behind"
        italic="every Poolcorp project."
        intro="Experienced professionals with deep, on-site expertise in aquatic construction, remediation, and mechanical works — directly employed and led by Director Gabriel Gallo."
        meta={[
          { label: "Director", value: "Gabriel Gallo" },
          { label: "Headcount", value: String(TEAM.length) },
          { label: "Crew model", value: "Directly employed" },
          { label: "Based in", value: "Sydney NSW" },
        ]}
        image="/services/service-6.jpg"
      />

      <TeamGrid />
      <ContactStrip />
    </>
  );
}
