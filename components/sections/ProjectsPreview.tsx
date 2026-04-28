"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/lib/projects";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export function ProjectsPreview() {
  const [featured, ...rest] = CASE_STUDIES;

  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              <span className="mr-3 text-slate-400">03 —</span> Selected work
            </div>
            <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 md:text-5xl">
              Aquatic facilities we&apos;ve delivered across NSW.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pl-8 lg:text-right">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand"
            >
              <span className="relative">
                All case studies
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-brand transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        {featured && (
          <Reveal className="mt-14">
            <Link
              href={`/projects#${featured.slug}`}
              className="group grid gap-8 lg:grid-cols-12 lg:items-end"
            >
              <div className="overflow-hidden rounded-card shadow-soft lg:col-span-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.hero}
                  alt={featured.title}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="lg:col-span-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-brand">
                  Featured · {featured.category}
                </div>
                <h3 className="mt-2 text-2xl font-semibold text-slate-900 transition-colors group-hover:text-brand md:text-3xl">
                  {featured.title}
                </h3>
                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-200 pt-5 text-sm">
                  <div>
                    <dt className="text-slate-500">Scope</dt>
                    <dd className="font-medium text-slate-900">{featured.scope}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Duration</dt>
                    <dd className="font-medium text-slate-900">{featured.duration}</dd>
                  </div>
                </dl>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Read case study
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        )}

        <StaggerGroup
          className="mt-14 grid gap-8 md:grid-cols-3"
          staggerChildren={0.1}
        >
          {rest.map((s) => (
            <StaggerItem key={s.slug}>
              <Link href={`/projects#${s.slug}`} className="group block">
                <div className="overflow-hidden rounded-card shadow-soft">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.hero}
                    alt={s.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-brand">
                      {s.category}
                    </div>
                    <h3 className="mt-1.5 text-lg font-semibold text-slate-900 transition-colors group-hover:text-brand">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {s.scope} · {s.duration}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 flex-none text-slate-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
