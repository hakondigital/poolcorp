import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { CaseStudyList } from "@/components/sections/CaseStudyList";
import { PartnersList } from "@/components/sections/PartnersList";
import { ContactStrip } from "@/components/layout/ContactStrip";
import { CASE_STUDIES } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects — POOLCORP",
  description:
    "Selected case studies and council partners — Bathurst, Ku-Ring-Gai, Castle Hill, Sydney Olympic Park, and more aquatic facilities delivered across NSW.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        index="04"
        eyebrow="Projects"
        title="Selected case studies"
        italic="& council partners."
        intro="A portfolio of delivered repair and remediation projects for aquatic centres, councils, gyms, and health facilities. Every job completed safely, on programme, and to standard."
        meta={[
          { label: "Case studies", value: String(CASE_STUDIES.length) },
          { label: "Partners", value: "40+ councils" },
          { label: "Operating since", value: "2009" },
          { label: "Project register", value: "On request" },
        ]}
        image="/services/service-4.jpg"
      />

      {/* Quick index */}
      <section className="border-b border-slate-200 bg-sand-50 py-8">
        <div className="container-site">
          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Index
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {CASE_STUDIES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`#${s.slug}`}
                    className="text-slate-600 transition hover:text-brand"
                  >
                    {s.index} · {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#partners"
                  className="text-slate-600 transition hover:text-brand"
                >
                  + Partner facilities
                </Link>
              </li>
            </ul>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              Request register <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <CaseStudyList />
      <PartnersList />
      <ContactStrip />
    </>
  );
}
