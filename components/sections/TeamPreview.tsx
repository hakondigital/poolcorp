"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TEAM } from "@/lib/team";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export function TeamPreview() {
  return (
    <section className="relative bg-slate-50 py-24 md:py-32">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              <span className="mr-3 text-slate-400">04 —</span> The team
            </div>
            <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 md:text-5xl">
              Led by Director Gabriel Gallo.
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-5 lg:pl-8">
            <p className="text-base text-slate-600">
              A directly-employed crew of supervisors and technicians with deep
              on-site expertise in aquatic construction, remediation, and
              mechanical works.
            </p>
            <Link
              href="/team"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand"
            >
              <span className="relative">
                Meet the team
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-brand transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <StaggerGroup
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-6"
          staggerChildren={0.07}
        >
          {TEAM.map((m) => (
            <StaggerItem key={m.name} as="figure">
              <div className="overflow-hidden rounded-card bg-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.image}
                  alt={m.name}
                  className="aspect-[4/5] w-full object-cover grayscale transition duration-700 hover:grayscale-0 hover:scale-[1.05]"
                />
              </div>
              <figcaption className="mt-3">
                <div className="text-sm font-semibold text-slate-900">
                  {m.name}
                </div>
                <div className="text-xs text-slate-500">{m.role}</div>
              </figcaption>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
