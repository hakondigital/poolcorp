"use client";

import { TEAM } from "@/lib/team";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export function TeamGrid({ compact = false }: { compact?: boolean }) {
  return (
    <section className="relative bg-white py-24 md:py-32">
      <div className="container-site">
        <StaggerGroup
          className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3"
          staggerChildren={0.1}
        >
          {TEAM.map((m) => (
            <StaggerItem key={m.name} as="figure" className="group flex flex-col">
              <div className="relative overflow-hidden rounded-card bg-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.image}
                  alt={m.name}
                  className="aspect-[4/5] w-full object-cover grayscale transition duration-700 group-hover:grayscale-0 group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
              <figcaption className="mt-5">
                <div className="flex items-baseline justify-between gap-3 border-b border-slate-200 pb-3">
                  <h3 className="text-xl font-semibold text-slate-900">{m.name}</h3>
                </div>
                <div className="mt-3 text-sm font-semibold text-brand">{m.role}</div>
                {!compact && (
                  <p className="mt-4 text-sm text-slate-600">{m.bio}</p>
                )}
              </figcaption>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
