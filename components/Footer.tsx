"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import BrandLogo from "./BrandLogo";
import SocialLinks from "./SocialLinks";
import { BUSINESS_INFO } from "@/app/lib/businessInfo";

const FOOTER_COLUMNS = [
  {
    heading: "Learning & Prep",
    links: [
      { label: "All Courses", href: "/Cources" },
      { label: "Placement Prep Hub", href: "/placement-prep" },
      { label: "Career Roadmaps", href: "/roadmaps" },
      { label: "ATS Resume Builder", href: "/resume" },
    ],
  },
  {
    heading: "Platform & Pricing",
    links: [
      { label: "AI Mock Interview", href: "/mock-interview" },
      { label: "Ask AI Mentor", href: "/Ask-ai" },
      { label: "Pricing Details", href: "/pricing" },
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    heading: "Policies & Legal",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Refund & Cancellation Policy", href: "/refund-policy" },
      { label: "Sign In", href: "/Auth/Login" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#060417] text-slate-300">
      {/* Top gradient divider */}
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(99,102,241,0.45), rgba(34,211,238,0.35), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand, Verified Business & Customer Support Details */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <BrandLogo href="/" />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              End-to-end placement preparation and upskilling platform operated by{" "}
              <span className="text-slate-200 font-semibold">{BUSINESS_INFO.legalName}</span> — combining structured courses, aptitude drills, ATS resume coaching, and live AI voice mock interviews.
            </p>

            {/* Customer Support Details */}
            <div className="space-y-2 text-xs text-slate-300 pt-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Customer Support Details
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
                  className="text-indigo-300 hover:text-indigo-200 transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-fuchsia-400 shrink-0" />
                <span>{BUSINESS_INFO.location}</span>
              </p>
              <p className="flex items-center gap-2 text-slate-400">
                <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{BUSINESS_INFO.supportHours}</span>
              </p>
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Connect with {BUSINESS_INFO.legalName}
              </p>
              <SocialLinks size="sm" />
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">
                  {col.heading}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-400 hover:text-indigo-300 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & All Six Required Compliance Links */}
        <div className="pt-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.legalName} · {BUSINESS_INFO.location}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/about" className="hover:text-slate-300 transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Contact Us
            </Link>
            <Link href="/pricing" className="hover:text-slate-300 transition-colors">
              Pricing Details
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className="hover:text-slate-300 transition-colors">
              Refund &amp; Cancellation Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;