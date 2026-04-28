"use client";

import { PARTNERS } from "@/lib/projects";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export function PartnersList() {
  return (
    <section id="partners" className="bg-slate-50 py-24 md:py-32">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              <span className="mr-3 text-slate-400">—</span> Partners
            </div>
            <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 md:text-5xl">
              Councils &amp; aquatic facilities we&apos;ve worked with.
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-5 lg:pl-8">
            <p className="text-base text-slate-600">
              Long-standing relationships across NSW councils, aquatic centre
              operators, and commercial facility managers — supported by repeat
              engagements year after year.
            </p>
          </Reveal>
        </div>

        <StaggerGroup
          className="mt-12 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3"
          staggerChildren={0.04}
        >
          {PARTNERS.map((p, i) => (
            <StaggerItem
              key={p}
              as="li"
              className="flex items-baseline gap-4 border-b border-slate-200 py-4 transition-colors hover:border-brand/40"
            >
              <span className="font-mono text-xs text-slate-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm text-slate-800 md:text-base">{p}</span>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal delay={0.3}>
          <p className="mt-10 max-w-3xl text-sm text-slate-600">
            Plus 30+ additional councils, hotels, schools, and commercial
            operators across NSW &amp; interstate. Capability statement available
            on request.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
