"use client";

import Link from "next/link";
import { ArrowRight, Phone, Mail } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function ContactStrip() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand to-brand-800 text-white">
      <div className="absolute inset-0 -z-0 opacity-25">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/services/service-3.jpg"
          alt=""
          className="h-full w-full scale-105 object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-0 bg-gradient-to-r from-brand-800/95 via-brand-700/85 to-brand-700/40" />

      <div className="container-site relative grid gap-10 py-20 md:grid-cols-12 md:items-center md:py-24">
        <Reveal className="md:col-span-7">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-200">
            Get in touch
          </div>
          <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl">
            Have a facility or scope you&apos;d like us to assess?
          </h2>
          <p className="mt-5 max-w-xl text-base text-white/85 md:text-lg">
            We&apos;ll respond within one business day with next steps — site
            visit, scope of works, and an obligation-free quote.
          </p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="md:col-span-5 md:pl-8 md:border-l md:border-white/15"
        >
          <Link
            href="/contact"
            className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded bg-white px-6 py-4 text-sm font-semibold text-brand-700 transition md:w-auto"
          >
            <span className="absolute inset-0 origin-left scale-x-0 bg-brand-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
            <span className="relative">Request a Quote</span>
            <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <div className="mt-6 space-y-3 text-sm">
            <a href="tel:+61298765432" className="group flex items-center gap-3 text-white/90 hover:text-white">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 transition group-hover:bg-white/15">
                <Phone className="h-4 w-4" />
              </span>
              <span>(02) 9876 5432</span>
            </a>
            <a href="mailto:sales@poolcorp.com.au" className="group flex items-center gap-3 text-white/90 hover:text-white">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 transition group-hover:bg-white/15">
                <Mail className="h-4 w-4" />
              </span>
              <span>sales@poolcorp.com.au</span>
            </a>
            <a href="mailto:info@poolcorp.com.au" className="group flex items-center gap-3 text-white/90 hover:text-white">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 transition group-hover:bg-white/15">
                <Mail className="h-4 w-4" />
              </span>
              <span>info@poolcorp.com.au</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
