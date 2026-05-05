import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact / Enquiry — POOLCORP",
  description:
    "Request a project consultation for pool remediation, leak detection, waterproofing, tile and grout repair, or underwater repairs. Sydney-based, operating across NSW.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        index="06"
        eyebrow="Contact / Enquiry"
        title="Tell us about"
        italic="your facility."
        intro="Whether you're chasing a leak, planning tile and grout repairs, or scoping a full pool remediation, our team is ready to provide expert advice and a detailed scope of works."
        meta={[
          { label: "Phone", value: "(02) 9876 5432" },
          { label: "Sales", value: "sales@poolcorp.com.au" },
          { label: "General", value: "info@poolcorp.com.au" },
          { label: "Response", value: "Within 1 business day" },
        ]}
        image="/services/service-7.jpg"
      />

      <ContactForm />
    </>
  );
}
