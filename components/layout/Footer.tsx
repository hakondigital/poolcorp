import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="container-site py-16">
        <div className="grid gap-12 border-b border-slate-800 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo variant="light" />
            <p className="mt-5 max-w-md text-base text-slate-400">
              Commercial pool repair &amp; remediation specialists — leak
              detection, waterproofing, tile and grout repair, and underwater
              works for aquatic centres, gyms, and health facilities across NSW
              &amp; interstate.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Start a project <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-3">
            <FooterCol
              label="Site"
              links={[
                { href: "/", label: "Home" },
                { href: "/about", label: "About" },
                { href: "/services", label: "Services" },
                { href: "/projects", label: "Projects" },
                { href: "/team", label: "Team" },
                { href: "/contact", label: "Contact" },
              ]}
            />
          </div>

          <div className="lg:col-span-4">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
              Contact
            </div>
            <div className="mt-5 space-y-3 text-sm">
              <a href="tel:+61298765432" className="flex items-center gap-3 text-slate-300 hover:text-white">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700">
                  <Phone className="h-4 w-4" />
                </span>
                (02) 9876 5432
              </a>
              <a href="mailto:sales@poolcorp.com.au" className="flex items-center gap-3 text-slate-300 hover:text-white">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700">
                  <Mail className="h-4 w-4" />
                </span>
                sales@poolcorp.com.au
              </a>
              <a href="mailto:info@poolcorp.com.au" className="flex items-center gap-3 text-slate-300 hover:text-white">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700">
                  <Mail className="h-4 w-4" />
                </span>
                info@poolcorp.com.au
              </a>
              <span className="flex items-center gap-3 text-slate-300">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700">
                  <MapPin className="h-4 w-4" />
                </span>
                Unit 39, 5-7 Anella Ave, Sydney NSW
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-slate-500 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Poolcorp Pty Ltd. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="#" className="hover:text-white">Privacy</Link>
            <Link href="#" className="hover:text-white">Terms</Link>
            <Link href="#" className="hover:text-white">Capability statement</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  label,
  links,
}: {
  label: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
        {label}
      </div>
      <ul className="mt-5 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={`${l.href}-${l.label}`}>
            <Link href={l.href} className="text-slate-400 hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
