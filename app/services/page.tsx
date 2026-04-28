import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesList } from "@/components/sections/ServicesList";
import { Approach } from "@/components/sections/Approach";
import { ContactStrip } from "@/components/layout/ContactStrip";

export const metadata: Metadata = {
  title: "Services — POOLCORP",
  description:
    "Pool remediation, plant room mechanical upgrades, waterproofing, structural repair, new construction, and resurfacing for aquatic facilities across NSW.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        index="03"
        eyebrow="Services"
        title="Specialist services for"
        italic="aquatic facilities of every scale."
        intro="Six core service areas — engineered, programmed, and delivered by directly-employed crews. Detailed scopes, photographic records, and supervisor sign-off across every shift."
        meta={[
          { label: "Crew", value: "Directly employed" },
          { label: "Working hours", value: "Day · Night · Weekend" },
          { label: "Coverage", value: "NSW & Interstate" },
          { label: "Turnaround", value: "Days, not weeks" },
        ]}
        image="/services/service-2.jpg"
      />

      <ServicesList />
      <Approach />
      <ContactStrip />
    </>
  );
}
