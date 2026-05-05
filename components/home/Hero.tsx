"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const CAPABILITIES = [
  ["01", "Pool shell remediation"],
  ["02", "Leak detection"],
  ["03", "Waterproofing systems"],
  ["04", "Tile, grout & concrete repair"],
  ["05", "Underwater repairs"],
] as const;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 pt-[64px] text-white">
      <div className="absolute inset-0 -z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/projects/hero/hero-1.jpg"
          className="h-full w-full scale-105 object-cover"
        >
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-slate-950/55 to-slate-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
      </div>

      <div className="container-site relative grid min-h-[680px] grid-cols-12 items-center gap-8 py-20 md:min-h-[760px] md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 lg:col-span-8"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-white/85 backdrop-blur">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            Sydney NSW · Operating since 2009
          </div>

          <h1 className="mt-7 text-[44px] font-bold leading-[1.02] tracking-[-0.02em] md:text-[68px] lg:text-[84px]">
            Commercial pool
            <br />
            <span className="bg-gradient-to-r from-brand-200 via-accent-300 to-brand-200 bg-clip-text text-transparent">
              repair
            </span>{" "}
            &amp;
            <br />
            remediation.
          </h1>

          <p className="mt-7 max-w-xl text-lg text-white/80 md:text-xl">
            Specialist remedial contractors for aquatic centres, gyms, health
            facilities, splash parks, and councils across NSW. Tile and grout
            repair, leak detection, waterproofing, and resurfacing — on
            programme, every job.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition"
            >
              <span className="absolute inset-0 origin-left scale-x-0 bg-brand-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
              <span className="relative">Request a Quote</span>
              <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href="tel:+61298765432"
              className="group inline-flex items-center gap-2.5 text-sm text-white/90 hover:text-white"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition group-hover:border-white">
                <Phone className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-white/55">
                  Call us
                </span>
                <span className="font-semibold">(02) 9876 5432</span>
              </span>
            </a>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 lg:col-span-4 lg:pl-10 lg:border-l lg:border-white/15"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-300">
            Capabilities
          </div>
          <ul className="mt-5 space-y-3">
            {CAPABILITIES.map(([n, label]) => (
              <li
                key={n}
                className="group flex items-baseline gap-4 border-b border-white/10 pb-3 transition hover:border-accent/60"
              >
                <span className="font-mono text-xs text-accent-300">{n}</span>
                <span className="text-base text-white/85 transition group-hover:text-white">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </motion.aside>
      </div>

      <div className="container-site relative grid grid-cols-2 gap-6 border-t border-white/10 py-6 text-sm md:grid-cols-4">
        <Stat label="Years operating">
          <AnimatedCounter to={15} suffix="+" />
        </Stat>
        <Stat label="Projects delivered">
          <AnimatedCounter to={150} suffix="+" />
        </Stat>
        <Stat label="Council partners">
          <AnimatedCounter to={40} suffix="+" />
        </Stat>
        <Stat label="Coverage">NSW · ACT · QLD</Stat>
      </div>
    </section>
  );
}

function Stat({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div>
      <div className="text-xl font-semibold text-white md:text-2xl">{children}</div>
      <div className="mt-0.5 text-xs uppercase tracking-wide text-white/55">{label}</div>
    </div>
  );
}
