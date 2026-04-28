import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact / Enquiry — POOLCORP",
  description:
    "Request a project consultation for pool remediation, plant room upgrades, waterproofing, or new aquatic facility construction. Sydney-based, operating across NSW.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        index="06"
        eyebrow="Contact / Enquiry"
        title="Tell us about"
        italic="your facility."
        intro="Whether you're planning a new aquatic facility, require plant room remediation, or need structural repairs to an existing pool, our team is ready to provide expert advice and a detailed scope of works."
        meta={[
          { label: "Phone", value: "(02) 9876 5432" },
          { label: "Email", value: "info@poolcorp.com.au" },
          { label: "Location", value: "Sydney, NSW" },
          { label: "Response", value: "Within 1 business day" },
        ]}
        image="/services/service-7.jpg"
      />

      <ContactForm />
    </>
  );
}
