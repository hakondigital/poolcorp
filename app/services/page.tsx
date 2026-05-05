import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesList } from "@/components/sections/ServicesList";
import { Approach } from "@/components/sections/Approach";
import { ContactStrip } from "@/components/layout/ContactStrip";

export const metadata: Metadata = {
  title: "Services — POOLCORP",
  description:
    "Pool remediation, leak detection, waterproofing, tile and grout repair, underwater repairs, and resurfacing for aquatic centres, gyms, and health facilities across NSW.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        index="03"
        eyebrow="Services"
        title="Repair & remediation for"
        italic="aquatic facilities of every scale."
        intro="Six core service areas covering pool remediation, leak detection, waterproofing, tile and grout repair, underwater repairs, and resurfacing — programmed and delivered by directly-employed crews with detailed scopes and photographic records."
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
