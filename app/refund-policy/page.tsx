import type { Metadata } from "next";
import LegalPageShell, { LegalSection } from "@/components/LegalPageShell";
import { BUSINESS_INFO } from "@/app/lib/businessInfo";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy | Learnexa AI",
  description:
    "Read Learnexa AI's transparent cancellation rules, 7-day refund eligibility, and 5–7 business day Razorpay refund timelines.",
};

const REFUND_SECTIONS: LegalSection[] = [
  {
    id: "cancellation",
    title: "01. Subscription Cancellation Policy",
    paragraphs: [
      `At ${BUSINESS_INFO.legalName}, learners are never locked into long-term contracts. You may cancel your Pro Monthly (₹499/month) or Pro Quarterly (₹1,299/3 months) membership at any time before your next billing date.`,
      `To cancel an active subscription or pause renewal, email ${BUSINESS_INFO.email} or call ${BUSINESS_INFO.phoneDisplay} from your registered contact details. Once cancelled, no further recurring charges will be billed, and you retain full Pro access through the end of your current paid period.`,
    ],
  },
  {
    id: "refund-eligibility",
    title: "02. Refund Eligibility (7-Day Assurance)",
    paragraphs: [
      "Because our memberships provide immediate digital access to live AI Mock Interviews and ATS Resume tools, refunds are evaluated fairly under the following conditions:",
    ],
    bullets: [
      "Duplicate or Accidental Charges: 100% refund if you were billed twice for the same billing period due to a payment gateway or network retry error.",
      "Failed Access Activation: 100% refund if payment succeeded via Razorpay but Pro membership access was not activated within 24 hours.",
      "7-Day Satisfaction / Technical Issue Window: Full refund within 7 calendar days of initial purchase on Pro Monthly (₹499) or Pro Quarterly (₹1,299) if a verified platform technical issue prevents you from running mock interviews or resume scans and remains unresolved by our support team.",
    ],
  },
  {
    id: "non-refundable",
    title: "03. Non-Refundable Scenarios",
    paragraphs: [
      "Refund requests generally cannot be approved outside the 7-day window once extensive Pro usage (multiple full mock interview evaluations or bulk ATS resume rewrites) has already been consumed, or where an account has been suspended for violating our Terms & Conditions.",
    ],
  },
  {
    id: "timeline",
    title: "04. Refund Processing & Razorpay Settlement Timeline",
    paragraphs: [
      "Once a refund request is reviewed and approved by our support team, we initiate the refund immediately through Razorpay back to your original payment method (UPI, debit/credit card, or net banking).",
      "Approved refunds typically reflect in your bank account or statement within 5 to 7 business days, depending on your card issuer or bank processing timelines.",
    ],
  },
  {
    id: "how-to-request",
    title: "05. How to Request a Cancellation or Refund",
    paragraphs: [
      `To request a cancellation or refund, reach out to ${BUSINESS_INFO.legalName} with your registered email address, payment transaction ID, and date of payment:`,
    ],
    bullets: [
      `Email: ${BUSINESS_INFO.email} (Subject: Refund / Cancellation Request)`,
      `Phone Support: ${BUSINESS_INFO.phoneDisplay} (${BUSINESS_INFO.supportHours})`,
      `Location: ${BUSINESS_INFO.location}`,
      `Acknowledgement SLA: ${BUSINESS_INFO.responseSla}`,
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPageShell
      kicker="Billing Assurance"
      title="Cancellation & Refund Policy"
      subtitle={`Transparent cancellation and 7-day refund eligibility guidelines for ${BUSINESS_INFO.legalName} Pro Monthly (₹499) and Pro Quarterly (₹1,299) plans.`}
      activePath="/refund-policy"
      sections={REFUND_SECTIONS}
    />
  );
}
