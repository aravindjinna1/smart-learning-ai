import type { Metadata } from "next";
import LegalPageShell, { LegalSection } from "@/components/LegalPageShell";
import { BUSINESS_INFO } from "@/app/lib/businessInfo";

export const metadata: Metadata = {
  title: "Privacy Policy & Data Safety | Learnexa AI",
  description:
    "Read how Learnexa AI protects personal information, camera and microphone permissions, resume uploads, and Razorpay payment security.",
};

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "overview",
    title: "01. Scope & Commitment to Safety",
    paragraphs: [
      `${BUSINESS_INFO.legalName} operates an end-to-end placement preparation and upskilling platform based in ${BUSINESS_INFO.location}. Protecting the privacy, media permissions, academic records, and payment safety of students and job seekers is central to how we engineer our platform.`,
      `By accessing or using ${BUSINESS_INFO.legalName} services, you consent to the data practices described in this Privacy Policy.`,
    ],
  },
  {
    id: "data-collected",
    title: "02. Information We Collect",
    paragraphs: [
      "We collect only the information necessary to deliver learning tracks, AI interview coaching, resume analysis, and membership support:",
    ],
    bullets: [
      "Account Details: Name, email address, and encrypted password hash when you register or sign in.",
      "Resume & Career Inputs: Uploaded PDF, DOCX, or TXT files and target job titles submitted voluntarily for ATS resume review.",
      "Interview Session Data: Role preferences, text transcripts, and spoken audio snippets submitted during AI Mock Interview sessions for real-time feedback.",
      "Support Inquiries: Name, email, optional phone number, and message submitted through our Contact Us form or support channels.",
    ],
  },
  {
    id: "media-permissions",
    title: "03. Camera & Microphone Safety in AI Mock Interviews",
    paragraphs: [
      "Our live 1-on-1 AI Mock Interview experience requests browser camera and microphone permissions strictly after you start a mock meeting.",
      "Your webcam video preview stays entirely local inside your browser to simulate a realistic video meeting—we do not record, store, or transmit your camera video stream to third-party servers. Microphone audio is processed transiently solely to transcribe your interview answers and generate interviewer responses.",
    ],
  },
  {
    id: "resume-ai-handling",
    title: "04. Resume Parsing & AI Processing Security",
    paragraphs: [
      "Resumes uploaded to our ATS analyzer are parsed in memory to extract text and generate your ATS score, keyword recommendations, and improved bullet points.",
      `${BUSINESS_INFO.legalName} does not sell, rent, or trade your resume, contact details, or interview transcripts to recruiters, ad networks, or data brokers.`,
    ],
  },
  {
    id: "payments-razorpay",
    title: "05. Payment Security & Razorpay Integration",
    paragraphs: [
      "Paid memberships (Pro Monthly at ₹499/month and Pro Quarterly at ₹1,299/3 months) are processed through Razorpay's PCI-DSS compliant payment infrastructure.",
      `${BUSINESS_INFO.legalName} never collects, views, or stores your debit card number, credit card number, CVV, UPI PIN, or net-banking credentials on our servers. Only payment verification references and subscription status are retained for billing support and refund eligibility.`,
    ],
  },
  {
    id: "storage-cookies",
    title: "06. Cookies & Local Browser Storage",
    paragraphs: [
      "We use essential browser storage (localStorage and session tokens) to keep you signed in, remember your active membership selection, and track your learning roadmap checklists.",
      "You may clear browser storage or revoke camera/microphone permissions at any time from your browser settings.",
    ],
  },
  {
    id: "user-rights",
    title: "07. Data Retention, Access & Deletion Rights",
    paragraphs: [
      "We retain account and support records only as long as necessary to provide active services, resolve billing inquiries, and meet legal obligations.",
      `You may request access, correction, or complete deletion of your account data at any time by emailing ${BUSINESS_INFO.email} or calling ${BUSINESS_INFO.phoneDisplay}. Verified deletion requests are processed within 7 business days.`,
    ],
  },
  {
    id: "grievance",
    title: "08. Privacy & Grievance Officer Contact",
    paragraphs: [
      `If you have any questions, safety concerns, or data requests regarding ${BUSINESS_INFO.legalName}, please contact our Grievance & Support Team:`,
    ],
    bullets: [
      `Business Name: ${BUSINESS_INFO.legalName}`,
      `Email: ${BUSINESS_INFO.email}`,
      `Phone: ${BUSINESS_INFO.phoneDisplay}`,
      `Location: ${BUSINESS_INFO.location}`,
      `Hours: ${BUSINESS_INFO.supportHours}`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      kicker="Trust, Safety & Compliance"
      title="Privacy Policy"
      subtitle={`How ${BUSINESS_INFO.legalName} protects learner data, camera and microphone privacy, resume uploads, and payment transactions.`}
      activePath="/privacy-policy"
      sections={PRIVACY_SECTIONS}
    />
  );
}
