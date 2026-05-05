"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

const SERVICES = [
  {
    n: "01",
    title: "Pool Remediation",
    body:
      "Surface preparation, crack repair, and high-quality coating systems for competition, learn-to-swim, leisure, recovery pools, splash parks, and spas.",
    image: "/projects/bathurst/06-finished.jpg",
  },
  {
    n: "02",
    title: "Leak Detection",
    body:
      "Locating concealed leaks across pool shells, balance tanks, troughs, and pipework — pinpointed and reported so the right repair scope can be programmed.",
    image: "/services/service-2.jpg",
  },
  {
    n: "03",
    title: "Waterproofing Systems",
    body:
      "Multi-layer waterproofing for balance tanks, pool troughs, surrounds, and recovery-pool infrastructure — substrate prep through to final coat.",
    image: "/projects/kuringgai/02-joint-work.jpg",
  },
  {
    n: "04",
    title: "Tile, Grout & Concrete Repair",
    body:
      "Replacement of broken or loose tiles, regrouting of pools and surrounds, silicone joint renewal, and targeted concrete repairs to ageing aquatic infrastructure.",
    image: "/projects/castlehill/04-hazmat-entry.jpg",
  },
  {
    n: "05",
    title: "Underwater Repairs",
    body:
      "In-pool tile and grout repairs delivered without draining the facility — coordinated through our specialist commercial diving partners and supervised on site.",
    image: "/services/service-4.jpg",
  },
  {
    n: "06",
    title: "Resurfacing & Repaint",
    body:
      "Sand-back and recoating with high-performance aquatic finishes — fast turnarounds with detailed lane-line and depth-marker reinstatement.",
    image: "/services/service-1.jpg",
  },
];

export function ServicesList() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="services"
      className="relative bg-gradient-to-b from-white via-sand-50 to-white py-24 md:py-32"
    >
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              <span className="mr-3 text-slate-400">02 —</span> Services
            </div>
            <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 md:text-5xl">
              Six specialist service lines, delivered in-house.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pl-8">
            <p className="text-base text-slate-600">
              Every job engineered, programmed, and delivered by our directly
              employed crews — backed by detailed scopes, daily supervisor
              sign-off, and photographic records.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Sticky image panel */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 overflow-hidden rounded-card shadow-soft ring-1 ring-slate-200/70">
              <AnimatePresence mode="wait">
                <motion.img
                  key={SERVICES[active].image}
                  src={SERVICES[active].image}
                  alt={SERVICES[active].title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="aspect-[5/6] w-full object-cover"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 to-transparent p-5">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-200">
                  {SERVICES[active].n}
                </div>
                <div className="text-lg font-semibold text-white">
                  {SERVICES[active].title}
                </div>
              </div>
            </div>
          </div>

          {/* Service rows */}
          <div className="lg:col-span-7">
            <ul className="divide-y divide-slate-200 border-y border-slate-200">
              {SERVICES.map((s, i) => (
                <li key={s.n}>
                  <Link
                    href="/services"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group grid grid-cols-12 items-start gap-4 py-7 transition-colors"
                  >
                    <div className="col-span-2 sm:col-span-1">
                      <span
                        className={`font-mono text-sm transition-colors ${
                          active === i ? "text-brand" : "text-slate-400"
                        }`}
                      >
                        {s.n}
                      </span>
                    </div>
                    <div className="col-span-10 sm:col-span-9 lg:col-span-9">
                      <h3
                        className={`text-xl font-semibold transition-colors md:text-2xl ${
                          active === i ? "text-brand" : "text-slate-900"
                        }`}
                      >
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 md:text-base">
                        {s.body}
                      </p>
                    </div>
                    <div className="col-span-12 flex justify-end sm:col-span-2">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all ${
                          active === i
                            ? "border-brand bg-brand text-white"
                            : "border-slate-300 text-slate-500"
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
