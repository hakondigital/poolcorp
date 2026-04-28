"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function PageHero({
  index,
  eyebrow,
  title,
  italic,
  intro,
  meta,
  image,
  className,
}: {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  italic?: string;
  intro?: string;
  meta?: { label: string; value: string }[];
  image: string;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-slate-950 pt-[64px] text-white",
        className,
      )}
    >
      <div className="absolute inset-0 -z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt=""
          className="h-full w-full scale-105 object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-slate-950/55 to-slate-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
      </div>

      <div className="container-site relative grid grid-cols-12 gap-8 py-24 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 lg:col-span-8"
        >
          <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
            {index && <span className="text-accent-300">{index}</span>}
            <span className="inline-block h-px w-8 bg-white/40" />
            {eyebrow}
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-[-0.015em] md:text-6xl">
            {title}
            {italic && (
              <>
                {" "}
                <span className="bg-gradient-to-r from-brand-200 via-accent-300 to-brand-200 bg-clip-text text-transparent">
                  {italic}
                </span>
              </>
            )}
          </h1>

          {intro && (
            <p className="mt-6 max-w-2xl text-base text-white/80 md:text-lg">
              {intro}
            </p>
          )}
        </motion.div>

        {meta && meta.length > 0 && (
          <motion.aside
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-12 self-end lg:col-span-4 lg:pl-8 lg:border-l lg:border-white/15"
          >
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="text-xs uppercase tracking-wide text-white/55">
                    {m.label}
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-white">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        )}
      </div>
    </section>
  );
}
