"use client";

import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

const STEPS = [
  {
    n: "01",
    title: "Site assessment",
    body:
      "We attend site, listen to operator priorities, and document existing conditions — pool shells, tiles and grout, balance tanks, troughs, and surrounding infrastructure.",
  },
  {
    n: "02",
    title: "Detailed scope",
    body:
      "We prepare a written scope of works with materials, sequencing, and a programme that protects facility uptime — including out-of-hours options.",
  },
  {
    n: "03",
    title: "Mobilisation",
    body:
      "Directly-employed crews arrive equipped, accredited, and briefed. Site setup, scaffolding, and protections installed before remedial works begin.",
  },
  {
    n: "04",
    title: "Execution",
    body:
      "Work delivered under our quality and safety systems with daily supervisor sign-off, photographic records, and progressive client updates.",
  },
  {
    n: "05",
    title: "Commissioning & handover",
    body:
      "Surfaces reinstated, leaks pressure-tested, and the facility returned to operation with as-built documentation and warranties handed over.",
  },
];

export function Approach() {
  return (
    <section className="relative bg-white py-24 md:py-32">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              <span className="mr-3 text-slate-400">—</span> How we work
            </div>
            <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 md:text-5xl">
              Five phases — documented end-to-end.
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-5 lg:pl-8">
            <p className="text-base text-slate-600">
              Every project follows the same proven sequence — predictable
              timelines, clear handoffs, and a paper trail you can audit.
            </p>
          </Reveal>
        </div>

        <StaggerGroup
          className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-5"
          staggerChildren={0.1}
        >
          {STEPS.map((s) => (
            <StaggerItem
              key={s.n}
              as="li"
              className="group relative overflow-hidden rounded-card border border-slate-200 bg-white p-6 transition duration-500 hover:-translate-y-1 hover:border-brand/40 hover:shadow-soft"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand to-accent transition-transform duration-500 group-hover:scale-x-100" />
              <div className="text-3xl font-bold text-brand/30 transition-colors duration-500 group-hover:text-brand">
                {s.n}
              </div>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{s.body}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
