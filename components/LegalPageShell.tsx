import Link from "next/link";
import { ShieldCheck, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { BUSINESS_INFO } from "@/app/lib/businessInfo";

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageShellProps {
  kicker: string;
  title: string;
  subtitle: string;
  activePath: "/privacy-policy" | "/terms" | "/refund-policy";
  sections: LegalSection[];
}

const LEGAL_NAV = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cancellation & Refund Policy", href: "/refund-policy" },
  { label: "Contact Us", href: "/contact" },
] as const;

export default function LegalPageShell({
  kicker,
  title,
  subtitle,
  activePath,
  sections,
}: LegalPageShellProps) {
  return (
    <main className="min-h-screen bg-[#090721] text-slate-100">
      {/* Header */}
      <section className="border-b border-white/10 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-3">
            {kicker}
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight text-balance max-w-3xl">
            {title}
          </h1>
          <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-3xl">
            {subtitle}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-400">
            <span>Business Entity: {BUSINESS_INFO.legalName}</span>
            <span aria-hidden="true">·</span>
            <span>Effective: {BUSINESS_INFO.effectiveDate}</span>
            <span aria-hidden="true">·</span>
            <span>Jurisdiction: {BUSINESS_INFO.location}</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Rail: Quick Index + Verified Merchant Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-8 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                On This Page
              </p>
              <nav aria-label="Page sections" className="space-y-2.5">
                {sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block text-sm text-slate-300 hover:text-cyan-300 transition-colors leading-snug"
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Merchant &amp; Grievance Contact</span>
              </div>
              <div className="space-y-2.5 text-xs text-slate-300">
                <p className="font-semibold text-white text-sm">
                  {BUSINESS_INFO.legalName}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-mono hover:text-cyan-300 transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="text-indigo-300 hover:text-indigo-200 transition-colors break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </p>
                <p className="flex items-center gap-2 text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-fuchsia-400 shrink-0" />
                  <span>{BUSINESS_INFO.location}</span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Related Policies
              </p>
              <div className="space-y-2">
                {LEGAL_NAV.map((item) => {
                  const isCurrent = item.href === activePath;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between text-sm py-1 transition-colors ${
                        isCurrent
                          ? "text-cyan-300 font-semibold"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Column: Numbered Clauses */}
          <div className="lg:col-span-8 space-y-8">
            {sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-8 pb-8 border-b border-white/10 last:border-b-0"
              >
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3">
                  {section.title}
                </h2>
                <div className="space-y-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-[72ch]">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="list-disc pl-5 space-y-2 pt-1 text-slate-300">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
