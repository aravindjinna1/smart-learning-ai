"use client";

import Link from "next/link";
import { useState } from "react";
import Lagout from "@/app/Auth/Lagout/lagout";
import BrandLogo from "./BrandLogo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/Cources" },
  { label: "Mock Interview", href: "/mock-interview" },
  { label: "Placement Prep", href: "/placement-prep" },
  { label: "Roadmaps", href: "/roadmaps" },
  { label: "Ask AI", href: "/Ask-ai" },
  { label: "Resume", href: "/resume" },
  { label: "Pricing", href: "/pricing" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full border-b border-white/[0.07] bg-[#090721]/85 backdrop-blur-md relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-5 md:px-8 py-4">
        {/* Zone 1: Brand Logo */}
        <BrandLogo href="/" />

        {/* Zone 2: Single-line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-5 text-[13px] font-semibold text-slate-300">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: Auth Action & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Lagout />

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden relative w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            <span
              className={`absolute h-[2px] w-5 bg-white transition-all duration-200 ${
                open ? "rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute h-[2px] w-5 bg-white transition-all duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute h-[2px] w-5 bg-white transition-all duration-200 ${
                open ? "-rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Menu Drawer */}
      {open && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#0b0829]/95 backdrop-blur-xl border-b border-white/10 z-50">
          <div className="flex flex-col px-6 py-5 gap-3.5 text-slate-300 font-semibold text-sm">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1.5 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;