import type { Metadata } from "next";
import Link from "next/link";
import PricingSection from "@/components/PricingSection";
import { BUSINESS_INFO } from "@/app/lib/businessInfo";
import { Phone, Mail, MapPin, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing & Subscription Plans | Learnexa AI",
  description:
    "Explore Learnexa AI subscription plans: Starter (₹0), Pro Monthly (₹499/month), and Pro Quarterly (₹1,299/3 months) with instant digital access after payment.",
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#090721] text-slate-100">
      {/* Top Banner */}
      <section className="border-b border-white/10 bg-white/[0.02] px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-3">
            Transparent INR Subscription Plans
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight text-balance max-w-3xl">
            {BUSINESS_INFO.legalName} Pricing &amp; Service Offerings
          </h1>
          <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-3xl">
            Choose a free Starter account or upgrade to Pro Monthly (₹499/month) or Pro Quarterly (₹1,299/3 months) for unlimited 1-on-1 live AI Mock Interviews, ATS resume rewrites, and full placement prep access. All paid memberships activate digitally immediately upon payment confirmation.
          </p>
        </div>
      </section>

      {/* Main Pricing Cards, Modal, Post-Payment Access Guide & Compliance Bar */}
      <PricingSection />

      {/* Customer Support & Policy Verification Summary */}
      <section className="border-t border-white/10 bg-white/[0.02] px-6 py-14">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#0b0826] p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-white font-bold text-base">
              <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0" />
              <h2>Customer Support Details</h2>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Need help activating your subscription, reviewing a billing receipt, or requesting a cancellation or refund? Contact our support team directly:
            </p>
            <div className="space-y-2.5 text-sm text-slate-200 pt-1">
              <p>
                <span className="text-slate-400">Business Name:</span>{" "}
                <strong className="text-white">{BUSINESS_INFO.legalName}</strong>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href={BUSINESS_INFO.emailHref} className="text-indigo-300 hover:underline">
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                <a href={BUSINESS_INFO.phoneHref} className="font-mono tabular-nums hover:text-cyan-300">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-fuchsia-400 shrink-0" />
                <span>{BUSINESS_INFO.location} · {BUSINESS_INFO.supportHours}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#0b0826] p-6 sm:p-7 space-y-4">
            <h2 className="text-base font-bold text-white">
              Billing Transparency &amp; Merchant Policies
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Review our complete terms, privacy protections, and 7-day refund &amp; cancellation assurance before subscribing.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm">
              <Link
                href="/terms"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-slate-200 hover:border-indigo-400/50 hover:text-white transition-colors"
              >
                <span>Terms &amp; Conditions</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/privacy-policy"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-slate-200 hover:border-indigo-400/50 hover:text-white transition-colors"
              >
                <span>Privacy Policy</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/refund-policy"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-slate-200 hover:border-indigo-400/50 hover:text-white transition-colors"
              >
                <span>Refund &amp; Cancellation Policy</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/contact"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-slate-200 hover:border-indigo-400/50 hover:text-white transition-colors"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
