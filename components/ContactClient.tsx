"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Copy,
  Check,
  ShieldCheck,
  Send,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { BUSINESS_INFO, SERVICE_OFFERINGS } from "@/app/lib/businessInfo";

const TOPICS = [
  "Membership & Billing",
  "AI Mock Interview Support",
  "Refund / Cancellation Request",
  "Campus / Placement Partnership",
  "Privacy & Safety Inquiry",
  "General Support",
] as const;

type TopicOption = (typeof TOPICS)[number];

export default function ContactClient() {
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState<TopicOption>("Membership & Billing");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    ticketId: string;
    message: string;
  } | null>(null);

  const handleCopy = async (field: "phone" | "email", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg("Please describe your inquiry in at least 10 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          topic,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || "Unable to submit your inquiry right now.");
        return;
      }

      setReceipt({
        ticketId: data.ticketId,
        message: data.message,
      });
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setErrorMsg("Network error while sending your message. Please email or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#090721] text-slate-100">
      {/* Page Header */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-3">
            Official Merchant &amp; Student Support
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight text-balance">
            Contact {BUSINESS_INFO.legalName}
          </h1>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Reach our support and verification team for membership billing, AI Mock Interview assistance, refund requests, or campus partnerships. Verified business details, pricing, and safety policies are listed openly below.
          </p>
        </div>
      </section>

      {/* Main Split: Verified Business Card + Interactive Inquiry Form */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Verified Business & Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 sm:p-7">
              <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
                <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0" />
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Verified Business Details
                  </h2>
                  <p className="text-xs text-slate-400">
                    Registered entity &amp; direct support channels
                  </p>
                </div>
              </div>

              <dl className="mt-5 space-y-5 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Business Name
                  </dt>
                  <dd className="mt-1 text-base font-bold text-white">
                    {BUSINESS_INFO.legalName}
                  </dd>
                  <dd className="text-xs text-slate-400 mt-0.5">
                    {BUSINESS_INFO.tagline}
                  </dd>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-indigo-400" />
                    Contact Phone Number
                  </dt>
                  <dd className="mt-1.5 flex items-center justify-between gap-3">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-mono text-base font-semibold text-white hover:text-cyan-300 transition-colors tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy("phone", BUSINESS_INFO.phoneRaw)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 transition-colors whitespace-nowrap shrink-0"
                    >
                      {copiedField === "phone" ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-cyan-400" />
                    Official Support Email
                  </dt>
                  <dd className="mt-1.5 flex items-center justify-between gap-3">
                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="text-base font-semibold text-indigo-300 hover:text-indigo-200 transition-colors break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy("email", BUSINESS_INFO.email)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 transition-colors whitespace-nowrap shrink-0"
                    >
                      {copiedField === "email" ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-fuchsia-400" />
                    Operational Address
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-slate-200">
                    {BUSINESS_INFO.location}
                  </dd>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" />
                    Support Hours &amp; SLA
                  </dt>
                  <dd className="mt-1 text-sm text-slate-200">
                    {BUSINESS_INFO.supportHours}
                  </dd>
                  <dd className="text-xs text-slate-400 mt-0.5">
                    Standard response time: {BUSINESS_INFO.responseSla}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Trust & Legal Quick Links */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
              <h3 className="text-sm font-bold text-white mb-2">
                Safety, Privacy &amp; Billing Policies
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Review how {BUSINESS_INFO.legalName} protects user media, processes resumes, and handles subscription cancellations and Razorpay refunds.
              </p>
              <div className="flex flex-col gap-2.5 text-sm">
                <Link
                  href="/privacy-policy"
                  className="flex items-center justify-between text-slate-200 hover:text-cyan-300 transition-colors py-1"
                >
                  <span>Privacy Policy &amp; Data Safety</span>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </Link>
                <Link
                  href="/terms"
                  className="flex items-center justify-between text-slate-200 hover:text-cyan-300 transition-colors py-1 border-t border-white/5 pt-2.5"
                >
                  <span>Terms &amp; Conditions</span>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </Link>
                <Link
                  href="/refund-policy"
                  className="flex items-center justify-between text-slate-200 hover:text-cyan-300 transition-colors py-1 border-t border-white/5 pt-2.5"
                >
                  <span>Cancellation &amp; Refund Policy</span>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Support Inquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-white/[0.035] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white">Send Us a Message</h2>
            <p className="text-sm text-slate-400 mt-1">
              Have a question about plans, interview sessions, or billing? Submit an inquiry below or email{" "}
              <a href={BUSINESS_INFO.emailHref} className="text-indigo-300 hover:underline">
                {BUSINESS_INFO.email}
              </a>
              .
            </p>

            {receipt ? (
              <div className="mt-6 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-mono font-semibold text-emerald-300 uppercase tracking-wider tabular-nums">
                      Reference ID: {receipt.ticketId}
                    </p>
                    <h3 className="text-lg font-bold text-white mt-1">
                      Inquiry Received
                    </h3>
                    <p className="text-sm text-slate-200 mt-2 leading-relaxed">
                      {receipt.message}
                    </p>
                    <p className="text-xs text-slate-400 mt-3">
                      For urgent matters, call{" "}
                      <a href={BUSINESS_INFO.phoneHref} className="text-white font-mono hover:underline">
                        {BUSINESS_INFO.phoneDisplay}
                      </a>{" "}
                      during support hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="mt-5 px-4 py-2 rounded-lg text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-200 flex items-center gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl bg-[#07051a] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-[#07051a] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full rounded-xl bg-[#07051a] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value as TopicOption)}
                      className="w-full rounded-xl bg-[#07051a] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {TOPICS.map((item) => (
                        <option key={item} value={item} className="bg-[#090721]">
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details of your question, subscription plan, or partnership request..."
                    className="w-full rounded-xl bg-[#07051a] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-slate-400">
                    Protected under our{" "}
                    <Link href="/privacy-policy" className="text-indigo-300 hover:underline">
                      Privacy Policy
                    </Link>
                    . We never sell or share contact information.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? "Submitting..." : "Submit Inquiry"}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Verified Service Offerings & Pricing Reference (for Transparent Onboarding & Billing) */}
      <section className="border-t border-white/10 bg-white/[0.02] py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
                Service Offerings &amp; Transparent Pricing
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {BUSINESS_INFO.legalName} Membership Plans ({BUSINESS_INFO.currency})
              </h2>
            </div>
            <Link
              href="/#pricing"
              className="text-sm font-semibold text-cyan-300 hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0"
            >
              Compare Full Plan Details →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICE_OFFERINGS.map((service) => (
              <div
                key={service.id}
                className="rounded-2xl border border-white/10 bg-[#0b0826] p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-white/10">
                    <h3 className="text-lg font-bold text-white">{service.planName}</h3>
                    <span className="text-2xl font-extrabold text-cyan-300 font-mono tabular-nums">
                      {service.price}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">{service.billingCycle}</p>
                  <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                    {service.summary}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                        <Check className="w-3.5 h-3.5 text-indigo-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={service.targetRoute}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-300 hover:text-indigo-200 transition-colors pt-2"
                >
                  <span>Explore {service.planName}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
