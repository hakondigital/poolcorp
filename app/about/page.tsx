import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Approach } from "@/components/sections/Approach";
import { ContactStrip } from "@/components/layout/ContactStrip";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Hammer, Clock, ShieldCheck, MessageSquare, HeartHandshake, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About — POOLCORP",
  description:
    "Sydney-based specialist contractor delivering pool repair and remediation — leak detection, waterproofing, tile and grout repair, and underwater works for aquatic centres, gyms, and health facilities.",
};

const VALUES = [
  {
    n: "01",
    title: "Workmanship",
    icon: Hammer,
    body:
      "Detail is non-negotiable. Every coat, joint, and fitting is set to a standard our director would personally sign off on.",
  },
  {
    n: "02",
    title: "Reliability",
    icon: Clock,
    body:
      "We commit to programme dates and we hit them. Operators rely on us to return their facility to service when promised.",
  },
  {
    n: "03",
    title: "Safety",
    icon: ShieldCheck,
    body:
      "SafeWork-compliant systems, confined-space and working-at-heights certified crews, and supervisor sign-off across every shift.",
  },
  {
    n: "04",
    title: "Communication",
    icon: MessageSquare,
    body:
      "Daily updates, photographic records, and a single point of contact from initial enquiry through to handover.",
  },
  {
    n: "05",
    title: "Care for the facility",
    icon: HeartHandshake,
    body:
      "We work around the public — overnights, weekends, staged shutdowns — to keep aquatic centres open whenever we can.",
  },
  {
    n: "06",
    title: "Continuity",
    icon: Users,
    body:
      "A directly-employed team that returns to client sites year after year, building deep familiarity with every facility.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="02"
        eyebrow="About Poolcorp"
        title="A specialist contractor for"
        italic="commercial pool repair & remediation."
        intro="Founded over fifteen years ago and led by Director Gabriel Gallo, Poolcorp has grown into a trusted repair and remediation specialist for aquatic centres, gyms, health facilities, splash parks, councils, hotels, and schools across NSW and interstate."
        meta={[
          { label: "Founded", value: "2009" },
          { label: "Director", value: "Gabriel Gallo" },
          { label: "Headquartered", value: "Sydney, NSW" },
          { label: "Operates", value: "NSW · ACT · QLD" },
        ]}
        image="/services/service-3.jpg"
      />

      {/* Brief */}
      <section className="relative bg-white py-24 md:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-card shadow-soft">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/services/service-1.jpg"
                alt="Poolcorp delivering aquatic remediation"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:pl-6">
            <Reveal>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                <span className="mr-3 text-slate-400">—</span> Brief
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 md:text-5xl">
                Remedial works that are programmed, documented, and built to
                last — from regional council pools to Olympic-scale aquatic
                centres.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 space-y-5 text-base text-slate-700 md:text-lg">
              <p>
                Poolcorp was established by Director Gabriel Gallo with a focus
                on remedial pool construction, waterproofing, and tile and grout
                repair for operational aquatic facilities. Over fifteen years,
                the business has expanded into leak detection, concrete repair,
                and underwater works delivered through specialist commercial
                diving partners.
              </p>
              <p>
                We work primarily across aquatic centres, gyms, health
                facilities, splash parks, saunas, balance tanks, hotels,
                schools, and commercial pool facilities — many of which we&apos;ve
                returned to year after year. Our advantage is a directly-employed
                crew, a culture of safety and detail, and a planning approach
                built around minimising disruption to the end-users of every
                facility we attend.
              </p>
              <p>
                Although Poolcorp is based in Sydney, we regularly undertake
                projects in regional areas and interstate, providing the same
                high standard of remedial pool repair, waterproofing, and
                resurfacing services wherever the job takes us.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Numeric proof */}
      <section className="border-y border-slate-200 bg-gradient-to-br from-brand-50 via-white to-accent-50">
        <div className="container-site grid grid-cols-2 divide-y divide-slate-200 md:grid-cols-4 md:divide-y-0 md:divide-x">
          {[
            { n: 15, suffix: "+", label: "Years operating" },
            { n: 150, suffix: "+", label: "Projects delivered" },
            { n: 40, suffix: "+", label: "Council partners" },
            { n: 100, suffix: "%", label: "Directly-employed crew" },
          ].map((m) => (
            <div key={m.label} className="px-6 py-12 md:px-10">
              <div className="text-5xl font-bold tracking-tight text-slate-900 md:text-6xl">
                <AnimatedCounter to={m.n} suffix={m.suffix} />
              </div>
              <div className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="relative bg-white py-24 md:py-32">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                <span className="mr-3 text-slate-400">—</span> Values
              </div>
              <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 md:text-5xl">
                What we hold ourselves to on every job.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 lg:pl-8">
              <p className="text-base text-slate-600">
                Six principles that shape how we plan, programme, and deliver
                every project — from a one-day tile repair to a multi-week
                pool remediation.
              </p>
            </Reveal>
          </div>

          <StaggerGroup
            className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            staggerChildren={0.07}
          >
            {VALUES.map((v) => (
              <StaggerItem
                key={v.title}
                className="group relative overflow-hidden rounded-card border border-slate-200 bg-white p-7 transition duration-500 hover:-translate-y-1 hover:border-brand/40 hover:shadow-soft"
              >
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand via-accent to-brand-300 transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-400">{v.n}</span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand transition group-hover:bg-brand group-hover:text-white">
                    <v.icon className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-900">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600">{v.body}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <Approach />
      <ContactStrip />
    </>
  );
}
