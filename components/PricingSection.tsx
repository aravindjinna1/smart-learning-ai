"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Check, X, ArrowRight, Video, FileCheck2, Brain, ShieldCheck } from "lucide-react";
import SocialLinks from "./SocialLinks";
import { BUSINESS_INFO } from "@/app/lib/businessInfo";

export interface PricingPlan {
  id: "starter" | "pro-monthly" | "pro-quarterly";
  name: string;
  tagline: string;
  price: string;
  billingPeriod: string;
  effectiveMonthly: string;
  badge?: string;
  accent: string;
  ctaLabel: string;
  highlights: string[];
  detailedFeatures: {
    category: string;
    items: string[];
  }[];
  idealFor: string;
  savingsNote?: string;
}

const PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Essential study resources for getting started with core tech tracks.",
    price: "₹0",
    billingPeriod: "Free forever",
    effectiveMonthly: "No card required",
    accent: "#22d3ee",
    ctaLabel: "View Starter Details",
    highlights: [
      "Access to all curated DSA, Python & Web Dev tracks",
      "Starter aptitude & logical reasoning sets",
      "2 AI Career Assistant queries per day",
      "Basic resume checklist & LaTeX templates",
    ],
    detailedFeatures: [
      {
        category: "Learning & Roadmaps",
        items: [
          "Structured DSA, Python, Web Dev, DevOps, Cloud & Data Science modules",
          "Interactive role-based learning roadmaps with progress tracking",
        ],
      },
      {
        category: "Placement Practice",
        items: [
          "Core quantitative & logical aptitude practice questions",
          "1 trial AI Mock Interview session preview",
        ],
      },
    ],
    idealFor: "First-year and second-year students exploring core CS fundamentals.",
  },
  {
    id: "pro-monthly",
    name: "Pro Monthly",
    tagline: "Complete end-to-end placement preparation with live AI mock interviews.",
    price: "₹499",
    billingPeriod: "per month",
    effectiveMonthly: "Billed monthly · Cancel anytime",
    badge: "Most Flexible",
    accent: "#6366f1",
    ctaLabel: "View Pro Monthly Details",
    highlights: [
      "Unlimited AI Mock Interviews (Live Meet Voice & Evaluation)",
      "Unlimited ATS Resume scoring, keyword gaps & full rewrites",
      "Full Company-Specific Aptitude & HR STAR Answer Lab",
      "24/7 Priority AI Technical & Coding Mentor",
    ],
    detailedFeatures: [
      {
        category: "AI Mock Interview Meet Suite",
        items: [
          "Live 1-on-1 spoken AI interviewer with real-time follow-up questions",
          "Role modes: Frontend, Full-Stack, Backend/System Design, Data Science & HR",
          "Detailed post-interview hiring scorecard (Technical Depth, Communication, Confidence)",
        ],
      },
      {
        category: "Resume & Placement Prep",
        items: [
          "Unlimited PDF & DOCX ATS resume scans tailored to your target job title",
          "Company-wise aptitude drills & behavioral STAR feedback",
          "Unlimited Ask AI technical tutoring & code debugging",
        ],
      },
    ],
    idealFor: "Final-year students and job seekers actively interviewing this month.",
  },
  {
    id: "pro-quarterly",
    name: "Pro Quarterly",
    tagline: "Built for a full campus placement season or job switch sprint.",
    price: "₹1,299",
    billingPeriod: "per 3 months",
    effectiveMonthly: "₹433/month · Save ₹198",
    badge: "Best Value",
    accent: "#e879f9",
    ctaLabel: "View Quarterly Details",
    highlights: [
      "Everything in Pro Monthly for 90 full days",
      "Save ₹198 compared to 3 monthly renewals",
      "Multi-round Interview Series (DSA + System Design + HR)",
      "90-Day Placement Readiness & Skill-Gap Tracker",
    ],
    detailedFeatures: [
      {
        category: "Full 90-Day Placement Coverage",
        items: [
          "Unlimited live voice AI mock interviews across technical, design & HR rounds",
          "Unlimited ATS resume tailoring across multiple target job descriptions",
          "Full access to aptitude drills, company tracks & roadmaps",
        ],
      },
      {
        category: "Quarterly Exclusive Benefits",
        items: [
          "Multi-round mock interview simulation (Screening → Technical → HR)",
          "Downloadable readiness summaries & progress milestones",
          "13% lower monthly cost (₹433/mo vs ₹499/mo)",
        ],
      },
    ],
    idealFor: "Students preparing across a full placement drive or professionals planning a 3-month switch.",
    savingsNote: "Save ₹198 over 3 months compared to Pro Monthly (₹499 × 3 = ₹1,497).",
  },
];

const subscribePlan = (callback: () => void) => {
  window.addEventListener("plan-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("plan-change", callback);
    window.removeEventListener("storage", callback);
  };
};

const getPlanSnapshot = () => localStorage.getItem("learnexa_active_plan");
const getServerPlanSnapshot = () => null;

export default function PricingSection() {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [activatedMessage, setActivatedMessage] = useState<string | null>(null);
  const activePlanId = useSyncExternalStore(
    subscribePlan,
    getPlanSnapshot,
    getServerPlanSnapshot
  );

  const handleActivatePlan = (plan: PricingPlan) => {
    localStorage.setItem("learnexa_active_plan", plan.id);
    window.dispatchEvent(new Event("plan-change"));
    setActivatedMessage(
      plan.id === "starter"
        ? "Starter plan is active on your account."
        : `${plan.name} (${plan.price}) activated! You now have full access to AI Mock Interviews & Placement Prep.`
    );
  };

  const closeModal = () => {
    setSelectedPlan(null);
    setActivatedMessage(null);
  };

  return (
    <section id="pricing" className="relative py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold tracking-wider uppercase text-indigo-400 mb-3">
            Placement Prep Membership
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight text-balance">
            Simple Plans for Every Stage of Preparation
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
            Click any plan card to inspect full feature breakdowns, mock interview limits, and placement support details.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PLANS.map((plan) => {
            const isHighlighted = plan.id === "pro-monthly";
            const isActive = activePlanId === plan.id;

            return (
              <div
                key={plan.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  setActivatedMessage(null);
                  setSelectedPlan(plan);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActivatedMessage(null);
                    setSelectedPlan(plan);
                  }
                }}
                className={`group relative flex flex-col justify-between rounded-2xl p-7 text-left cursor-pointer transition-all duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  isHighlighted
                    ? "bg-white/[0.06] border border-indigo-400/50 shadow-[0_0_40px_rgba(99,102,241,0.16)]"
                    : "bg-white/[0.035] border border-white/10 hover:border-white/25"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-xl font-bold text-slate-100">{plan.name}</h3>
                    {plan.badge && (
                      <span
                        className="text-xs font-semibold px-2.5 py-1 rounded-md whitespace-nowrap shrink-0"
                        style={{
                          background: `${plan.accent}20`,
                          color: plan.accent,
                          border: `1px solid ${plan.accent}44`,
                        }}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-400 leading-relaxed min-h-[42px]">
                    {plan.tagline}
                  </p>

                  {/* Price Block */}
                  <div className="mt-6 pb-6 border-b border-white/10">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold text-white tabular-nums">
                        {plan.price}
                      </span>
                      <span className="text-sm text-slate-400">{plan.billingPeriod}</span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium" style={{ color: plan.accent }}>
                      {plan.effectiveMonthly}
                    </p>
                  </div>

                  {/* Key Highlights */}
                  <ul className="mt-6 space-y-3">
                    {plan.highlights.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: plan.accent }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <div
                    className={`w-full py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
                      isHighlighted
                        ? "bg-indigo-600 group-hover:bg-indigo-500 text-white"
                        : "bg-white/[0.07] group-hover:bg-white/[0.12] text-slate-100 border border-white/10"
                    }`}
                  >
                    <span>{isActive ? "Current Plan · View Details" : plan.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* How Customers Access Paid Features After Payment */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-white/10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-1">
                Instant Digital Delivery
              </p>
              <h3 className="text-xl font-bold text-white">
                How You Access Paid Features After Payment
              </h3>
            </div>
            <Link
              href="/pricing"
              className="text-xs font-semibold text-indigo-300 hover:text-indigo-200 transition-colors whitespace-nowrap shrink-0"
            >
              Open Full Pricing Page →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="space-y-1.5">
              <p className="text-xs font-mono font-bold text-indigo-400">STEP 01</p>
              <h4 className="text-sm font-bold text-white">Complete Checkout</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Select Pro Monthly (₹499/mo) or Pro Quarterly (₹1,299/3 mo) and pay securely via UPI, card, or net banking.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-mono font-bold text-cyan-400">STEP 02</p>
              <h4 className="text-sm font-bold text-white">Immediate Account Activation</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Your digital Learnexa AI membership activates automatically upon payment verification—no physical shipping required.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-mono font-bold text-fuchsia-400">STEP 03</p>
              <h4 className="text-sm font-bold text-white">Sign In &amp; Launch Tools</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Sign in with your registered email to immediately unlock unlimited AI Mock Interviews, ATS Resume reviews, and Prep Hub modules.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-mono font-bold text-emerald-400">STEP 04</p>
              <h4 className="text-sm font-bold text-white">24-Hour Billing Support</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Need activation help or a refund? Contact{" "}
                <a href={BUSINESS_INFO.emailHref} className="text-indigo-300 hover:underline">
                  {BUSINESS_INFO.email}
                </a>{" "}
                or call {BUSINESS_INFO.phoneDisplay}.
              </p>
            </div>
          </div>
        </div>

        {/* Social Links Directly Below Pricing Cards */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-slate-200">
              Join our student &amp; job-seeker community
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Daily off-campus hiring updates, mock interview breakdowns, and placement prep tips.
            </p>
          </div>
          <SocialLinks showLabels />
        </div>

        {/* Merchant Billing & Trust Assurance Strip */}
        <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.025] px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-semibold text-slate-200">{BUSINESS_INFO.legalName}</span>
            <span aria-hidden="true">·</span>
            <span>{BUSINESS_INFO.location}</span>
            <span aria-hidden="true">·</span>
            <a href={BUSINESS_INFO.phoneHref} className="font-mono text-slate-300 hover:text-cyan-300 tabular-nums">
              {BUSINESS_INFO.phoneDisplay}
            </a>
            <span aria-hidden="true">·</span>
            <a href={BUSINESS_INFO.emailHref} className="text-indigo-300 hover:text-indigo-200">
              {BUSINESS_INFO.email}
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link href="/about" className="text-slate-300 hover:text-white transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="text-slate-300 hover:text-white transition-colors">
              Contact Us
            </Link>
            <Link href="/privacy-policy" className="text-slate-300 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-slate-300 hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/refund-policy" className="text-slate-300 hover:text-white transition-colors">
              Refund &amp; Cancellation Policy
            </Link>
          </div>
        </div>
      </div>

      {/* More Details About Plan Popup Modal */}
      {selectedPlan && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="plan-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0f0c2e] border border-white/15 p-6 sm:p-8 text-slate-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: selectedPlan.accent }}>
                  Plan Breakdown &amp; Benefits
                </p>
                <h3 id="plan-modal-title" className="text-2xl font-extrabold text-white mt-1">
                  {selectedPlan.name} — {selectedPlan.price}{" "}
                  <span className="text-sm font-medium text-slate-400">
                    ({selectedPlan.billingPeriod})
                  </span>
                </h3>
                <p className="text-sm text-slate-400 mt-1">{selectedPlan.effectiveMonthly}</p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close plan details"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Savings note if applicable */}
            {selectedPlan.savingsNote && (
              <div className="mt-5 rounded-xl bg-fuchsia-500/10 border border-fuchsia-400/30 px-4 py-3 text-xs sm:text-sm text-fuchsia-200">
                {selectedPlan.savingsNote}
              </div>
            )}

            {/* Detailed Feature Groups */}
            <div className="mt-6 space-y-6">
              {selectedPlan.detailedFeatures.map((group) => (
                <div key={group.category}>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    {group.category}
                  </h4>
                  <ul className="space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <Check
                          className="w-4 h-4 mt-0.5 shrink-0"
                          style={{ color: selectedPlan.accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Ideal For & Platform Pillars */}
            <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
              <div className="flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2.5">
                <Video className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Real-time Voice Mock Meet</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2.5">
                <FileCheck2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>ATS Resume Optimization</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2.5">
                <Brain className="w-4 h-4 text-fuchsia-400 shrink-0" />
                <span>Aptitude &amp; DSA Prep</span>
              </div>
            </div>

            <p className="mt-5 text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-200">Recommended for:</strong> {selectedPlan.idealFor}
            </p>

            {/* Confirmation feedback */}
            {activatedMessage && (
              <div className="mt-5 rounded-xl bg-emerald-500/15 border border-emerald-400/35 px-4 py-3 text-sm text-emerald-200 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>{activatedMessage}</span>
              </div>
            )}

            {/* Modal Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleActivatePlan(selectedPlan)}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
                >
                  {activePlanId === selectedPlan.id
                    ? `${selectedPlan.name} Active`
                    : selectedPlan.id === "starter"
                    ? "Activate Free Starter"
                    : `Choose ${selectedPlan.name} (${selectedPlan.price})`}
                </button>
                <Link
                  href="/mock-interview"
                  onClick={closeModal}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-colors"
                >
                  Try AI Mock Interview →
                </Link>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="text-xs font-semibold text-slate-400 hover:text-slate-200 px-2 py-1"
              >
                Close
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>
                Billed by {BUSINESS_INFO.legalName} · Support: {BUSINESS_INFO.phoneDisplay} ({BUSINESS_INFO.email})
              </span>
              <div className="flex items-center gap-3">
                <Link href="/refund-policy" onClick={closeModal} className="hover:text-cyan-300">
                  Refund Policy
                </Link>
                <Link href="/terms" onClick={closeModal} className="hover:text-cyan-300">
                  Terms
                </Link>
                <Link href="/privacy-policy" onClick={closeModal} className="hover:text-cyan-300">
                  Privacy
                </Link>
                <Link href="/contact" onClick={closeModal} className="hover:text-cyan-300">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
