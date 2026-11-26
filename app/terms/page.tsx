import type { Metadata } from "next";
import LegalPageShell, { LegalSection } from "@/components/LegalPageShell";
import { BUSINESS_INFO } from "@/app/lib/businessInfo";

export const metadata: Metadata = {
  title: "Terms & Conditions | Learnexa AI",
  description:
    "Terms and Conditions governing memberships, INR pricing, AI mock interviews, and platform usage on Learnexa AI.",
};

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    title: "01. Acceptance of Terms",
    paragraphs: [
      `These Terms & Conditions govern your access to and use of the website, learning modules, AI Mock Interview suite, ATS Resume tools, and paid memberships provided by ${BUSINESS_INFO.legalName} (${BUSINESS_INFO.location}).`,
      "By creating an account, purchasing a membership, or using any feature on our platform, you agree to comply with these terms.",
    ],
  },
  {
    id: "services-pricing",
    title: "02. Service Offerings & Transparent Pricing",
    paragraphs: [
      `${BUSINESS_INFO.legalName} provides digital placement preparation and technical upskilling services for students, freshers, and job seekers across the following plans in Indian Rupees (INR):`,
    ],
    bullets: [
      "Starter Membership (₹0 — Free Forever): Curated DSA, Python, Web Dev, Cloud, DevOps & AI/ML tracks, role roadmaps, starter aptitude practice, and basic AI queries.",
      "Pro Monthly (₹499 per month): Unlimited 1-on-1 live voice AI Mock Interviews with hiring scorecards, unlimited ATS resume scoring and rewrites, full aptitude and HR STAR drills, and 24/7 AI technical mentoring.",
      "Pro Quarterly (₹1,299 per 3 months): Full Pro Monthly benefits for 90 consecutive days plus multi-round mock interview series and 90-day placement readiness tracking (₹433/month effective, saving ₹198).",
    ],
  },
  {
    id: "payments",
    title: "03. Payments, Billing & Access Activation",
    paragraphs: [
      "All paid plans are billed in INR (₹) through authorized payment gateways including Razorpay (supporting UPI, cards, net banking, and wallets). Access to Pro features is activated promptly upon successful payment confirmation.",
      "Prices are transparent and displayed upfront prior to checkout. We reserve the right to update plan pricing for future billing cycles with prior notice.",
    ],
  },
  {
    id: "acceptable-use",
    title: "04. Account Security & Acceptable Use",
    paragraphs: [
      "You are responsible for maintaining the confidentiality of your login credentials and for all activity conducted under your account. You agree not to:",
    ],
    bullets: [
      "Share, resell, or redistribute paid account access or curated course materials commercially without written permission.",
      "Attempt to reverse-engineer, scrape, overload, or disrupt platform APIs or interview services.",
      "Upload unlawful, malicious, or infringing files through the resume analyzer or contact forms.",
    ],
  },
  {
    id: "ai-disclaimer",
    title: "05. Educational Purpose & AI Feedback Disclaimer",
    paragraphs: [
      `${BUSINESS_INFO.legalName} provides structured preparation materials, ATS resume insights, and simulated AI interviews solely for educational and career readiness purposes.`,
      "While our tools are built to reflect real technical and HR evaluation criteria, platform usage does not guarantee job offers or specific interview outcomes with third-party employers.",
    ],
  },
  {
    id: "ip-rights",
    title: "06. Intellectual Property",
    paragraphs: [
      `All platform design, software code, branding, interview rubrics, roadmaps, and original learning guides belong to ${BUSINESS_INFO.legalName}. Resumes and personal answers you upload remain your property.`,
    ],
  },
  {
    id: "governing-law",
    title: "07. Governing Law & Jurisdiction",
    paragraphs: [
      `These Terms & Conditions are governed by the laws of India. Any disputes arising from platform use or billing shall be subject to the exclusive jurisdiction of the courts in ${BUSINESS_INFO.location}.`,
      `For billing, legal, or account assistance, contact ${BUSINESS_INFO.email} or call ${BUSINESS_INFO.phoneDisplay}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPageShell
      kicker="Service Agreement"
      title="Terms & Conditions"
      subtitle={`Clear terms governing ${BUSINESS_INFO.legalName} learning services, Pro Monthly (₹499) and Pro Quarterly (₹1,299) memberships, and platform usage.`}
      activePath="/terms"
      sections={TERMS_SECTIONS}
    />
  );
}
