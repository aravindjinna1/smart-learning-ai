"use client";

import Link from "next/link";
import BrandLogo from "./BrandLogo";
import SocialLinks from "./SocialLinks";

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
    heading: "AI Career Tools",
    links: [
      { label: "AI Mock Interview", href: "/mock-interview" },
      { label: "Ask AI Mentor", href: "/Ask-ai" },
      { label: "Pricing Plans", href: "/#pricing" },
      { label: "Student Dashboard", href: "/Main" },
    ],
  },
  {
    heading: "Company & Access",
    links: [
      { label: "About Learnexa", href: "/about" },
      { label: "Sign In", href: "/Auth/Login" },
      { label: "Create Account", href: "/Auth/Register" },
      { label: "Reset Password", href: "/Auth/forgot-password" },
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
          {/* Brand & Mission */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <BrandLogo href="/" />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              End-to-end placement preparation and upskilling platform for students and job seekers — combining structured courses, aptitude drills, ATS resume coaching, and live AI voice mock interviews.
            </p>
            <div className="pt-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Connect with Learnexa
              </p>
              <SocialLinks size="sm" />
            </div>
            <p className="text-xs text-slate-500 pt-1">
              Questions or campus partnerships:{" "}
              <a
                href="mailto:support@learnexa.ai"
                className="text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                support@learnexa.ai
              </a>
            </p>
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

        {/* Bottom Copyright & Quick Info */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Learnexa. Built for students, graduates, and career switchers.</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-slate-300 transition-colors">
              About
            </Link>
            <Link href="/#pricing" className="hover:text-slate-300 transition-colors">
              Pricing
            </Link>
            <Link href="/mock-interview" className="hover:text-slate-300 transition-colors">
              Mock Interviews
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;