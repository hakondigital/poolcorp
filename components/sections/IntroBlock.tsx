"use client";

import Link from "next/link";
import { ArrowRight, Award, Users, ShieldCheck } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export function IntroBlock() {
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center">
        <Reveal direction="right" className="lg:col-span-5">
          <div className="relative">
            <div className="overflow-hidden rounded-card shadow-soft">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/services/service-5.jpg"
                alt="Aquatic facility delivered by Poolcorp"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-card bg-gradient-to-br from-brand to-brand-700 p-6 text-white shadow-soft lg:block">
              <div className="text-4xl font-bold">15+</div>
              <div className="mt-1 text-sm text-white/85">
                Years remediating
                <br />
                aquatic facilities
              </div>
            </div>
            <div className="absolute -top-4 -left-4 hidden h-24 w-24 rounded-card bg-accent/15 blur-xl lg:block" />
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pl-10">
          <Reveal>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              <span className="mr-3 text-slate-400">01 —</span> About Poolcorp
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 md:text-5xl">
              Repair &amp; remediation specialists for aquatic facilities.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-base text-slate-600 md:text-lg">
              POOLCORP are commercial pool contractors specialising in repair
              and remediation across aquatic centres, gyms, health facilities,
              splash parks, saunas, and balance tanks. Tile replacement,
              regrouting, leak detection, waterproofing, and underwater repairs
              — documented end-to-end and delivered safely.
            </p>
          </Reveal>

          <StaggerGroup
            className="mt-10 grid gap-6 sm:grid-cols-3"
            staggerChildren={0.08}
          >
            <StaggerItem>
              <Pillar
                icon={<Award className="h-5 w-5" />}
                title="Licensed & accredited"
                body="NSW Fair Trading licensed, confined-space and working-at-heights certified, SafeWork NSW compliant."
              />
            </StaggerItem>
            <StaggerItem>
              <Pillar
                icon={<Users className="h-5 w-5" />}
                title="Directly employed"
                body="In-house crews — no subcontractor surprises on site."
              />
            </StaggerItem>
            <StaggerItem>
              <Pillar
                icon={<ShieldCheck className="h-5 w-5" />}
                title="Documented delivery"
                body="Daily supervisor sign-off, photo records, as-built handover."
              />
            </StaggerItem>
          </StaggerGroup>

          <Reveal delay={0.2}>
            <Link
              href="/about"
              className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-brand"
            >
              <span className="relative">
                More about us
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-brand transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
              </span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Pillar({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-card border border-slate-200 bg-white p-5 transition hover:border-brand/40 hover:shadow-soft">
      <div className="inline-flex h-9 w-9 items-center justify-center rounded bg-brand-50 text-brand">
        {icon}
      </div>
      <div className="mt-4 text-sm font-semibold text-slate-900">{title}</div>
      <p className="mt-1.5 text-sm text-slate-600">{body}</p>
    </div>
  );
}
