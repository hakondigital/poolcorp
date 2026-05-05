"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

const ACCREDITATIONS = [
  "Licensed Builder — NSW Fair Trading",
  "SPASA Member — Swimming Pool & Spa Association",
  "ISO 9001 Quality Management Certified",
  "SafeWork NSW — Construction White Card",
  "Confined Space Entry — Certificate of Competency",
  "Working at Heights — Certificate of Competency",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="enquiry" className="bg-white py-24 md:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal direction="right" className="lg:col-span-5">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            <span className="mr-3 text-slate-400">—</span> Enquiry
          </div>
          <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 md:text-5xl">
            Request a project consultation.
          </h2>
          <p className="mt-4 max-w-md text-base text-slate-700">
            Whether you&apos;re chasing a leak, planning tile and grout repairs,
            scoping underwater works, or programming a full pool remediation,
            our team is ready to provide expert advice and a detailed scope of
            works.
          </p>

          <div className="mt-8 space-y-3 text-sm">
            <a href="tel:+61298765432" className="group flex items-center gap-3 text-slate-800 hover:text-brand">
              <Phone className="h-4 w-4 text-slate-500 transition-transform duration-300 group-hover:rotate-12 group-hover:text-brand" /> (02) 9876 5432
            </a>
            <a href="mailto:sales@poolcorp.com.au" className="group flex items-center gap-3 text-slate-800 hover:text-brand">
              <Mail className="h-4 w-4 text-slate-500 transition-colors group-hover:text-brand" /> sales@poolcorp.com.au
            </a>
            <a href="mailto:info@poolcorp.com.au" className="group flex items-center gap-3 text-slate-800 hover:text-brand">
              <Mail className="h-4 w-4 text-slate-500 transition-colors group-hover:text-brand" /> info@poolcorp.com.au
            </a>
            <span className="flex items-center gap-3 text-slate-800">
              <MapPin className="h-4 w-4 text-slate-500" /> Unit 39, 5-7 Anella Ave, Sydney NSW
            </span>
          </div>

          <div className="mt-10">
            <div className="text-sm font-semibold text-slate-900">
              Accreditations
            </div>
            <StaggerGroup
              className="mt-4 space-y-2 text-sm text-slate-700"
              staggerChildren={0.07}
            >
              {ACCREDITATIONS.map((a) => (
                <StaggerItem
                  key={a}
                  as="li"
                  className="flex items-start gap-2.5"
                >
                  <ShieldCheck className="mt-0.5 h-4 w-4 flex-none text-brand" />
                  {a}
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </Reveal>

        <Reveal direction="left" delay={0.1} className="lg:col-span-7">
          <div className="rounded-card border border-slate-200 bg-slate-50 p-6 md:p-8">
            <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-start py-6"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, delay: 0.1, type: "spring", stiffness: 200 }}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand"
                >
                  <CheckCircle2 className="h-6 w-6" />
                </motion.div>
                <h3 className="mt-4 text-2xl font-bold text-slate-900">
                  Thank you — we&apos;ll be in touch.
                </h3>
                <p className="mt-3 max-w-md text-sm text-slate-700">
                  One of our team will respond within one business day.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-5 text-sm font-medium text-brand hover:underline"
                >
                  Submit another enquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="grid gap-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" required name="name" placeholder="Your full name" />
                  <Field label="Organisation" name="org" placeholder="Council or company" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Email"
                    required
                    type="email"
                    name="email"
                    placeholder="you@organisation.com.au"
                  />
                  <Field label="Phone" type="tel" name="phone" placeholder="(02) XXXX XXXX" />
                </div>
                <Field
                  label="Project location / facility"
                  name="location"
                  placeholder="e.g. Blacktown Aquatic Centre, NSW"
                />
                <Select
                  label="Type of works"
                  name="works"
                  options={[
                    "Select…",
                    "Pool shell remediation",
                    "Leak detection",
                    "Waterproofing — balance tank / troughs",
                    "Tile, grout & concrete repair",
                    "Underwater repairs (no-drain)",
                    "Resurfacing & repaint",
                    "Other / multiple",
                  ]}
                />
                <FieldArea
                  label="Project description"
                  required
                  name="description"
                  placeholder="Describe the scope of works required…"
                />
                <button
                  type="submit"
                  className="group relative mt-1 inline-flex items-center justify-center gap-2 self-start overflow-hidden rounded bg-brand px-6 py-3 text-sm font-medium text-white"
                >
                  <span className="absolute inset-0 origin-left scale-x-0 bg-brand-600 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                  <span className="relative">Submit Enquiry</span>
                </button>
                <p className="text-xs text-slate-500">
                  We respect your privacy. Submissions go directly to our project team.
                </p>
              </motion.form>
            )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  required?: boolean;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">
        {label} {required && <span className="text-brand">*</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-1.5 block w-full rounded border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
      />
    </label>
  );
}

function FieldArea({
  label,
  required,
  name,
  placeholder,
}: {
  label: string;
  required?: boolean;
  name: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">
        {label} {required && <span className="text-brand">*</span>}
      </span>
      <textarea
        name={name}
        required={required}
        placeholder={placeholder}
        rows={5}
        className="mt-1.5 block w-full resize-y rounded border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
      />
    </label>
  );
}

function Select({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <select
        name={name}
        className="mt-1.5 block w-full rounded border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
