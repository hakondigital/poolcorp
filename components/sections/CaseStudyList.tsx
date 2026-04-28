"use client";

import { CASE_STUDIES } from "@/lib/projects";
import { Reveal } from "@/components/ui/Reveal";

export function CaseStudyList() {
  return (
    <section className="relative bg-white">
      <div className="container-site">
        {CASE_STUDIES.map((s, i) => (
          <article
            key={s.slug}
            id={s.slug}
            className="grid gap-10 border-t border-slate-200 py-24 first:border-t-0 first:pt-12 lg:grid-cols-12 lg:gap-12"
          >
            <Reveal
              className={i % 2 === 0 ? "lg:col-span-7" : "lg:col-span-7 lg:order-2"}
            >
              <div className="overflow-hidden rounded-card shadow-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.hero}
                  alt={s.title}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              {s.gallery.length > 0 && (
                <div className="mt-3 grid grid-cols-4 gap-3">
                  {s.gallery.slice(0, 4).map((g) => (
                    <div key={g} className="overflow-hidden rounded">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={g}
                        alt=""
                        className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-110"
                      />
                    </div>
                  ))}
                </div>
              )}
            </Reveal>

            <Reveal
              delay={0.05}
              className={i % 2 === 0 ? "lg:col-span-5" : "lg:col-span-5 lg:order-1"}
            >
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                Case study {s.index} · {s.category}
              </div>
              <h2 className="mt-3 text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 md:text-4xl">
                {s.title}
              </h2>

              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-slate-200 py-5 text-sm">
                <div>
                  <dt className="text-slate-500">Facility</dt>
                  <dd className="font-medium text-slate-900">{s.facility}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Duration</dt>
                  <dd className="font-medium text-slate-900">{s.duration}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-slate-500">Scope</dt>
                  <dd className="font-medium text-slate-900">{s.scope}</dd>
                </div>
              </dl>

              <div className="mt-6 space-y-4 text-base text-slate-700">
                {s.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}
