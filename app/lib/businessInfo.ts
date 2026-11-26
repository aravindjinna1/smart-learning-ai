export const BUSINESS_INFO = {
  legalName: "Learnexa AI",
  brandName: "Learnexa",
  tagline: "End-to-End AI Placement Preparation & Upskilling Platform",
  phoneRaw: "8106023616",
  phoneDisplay: "+91 8106023616",
  phoneHref: "tel:+918106023616",
  email: "learnexaai@gmail.com",
  emailHref: "mailto:learnexaai@gmail.com",
  location: "Hyderabad, Telangana, India",
  supportHours: "Monday – Saturday · 10:00 AM – 7:00 PM IST",
  responseSla: "Within 24 business hours",
  effectiveDate: "November 26, 2026",
  currency: "INR (₹)",
} as const;

export interface ServiceOfferingSummary {
  id: string;
  planName: string;
  price: string;
  billingCycle: string;
  summary: string;
  deliverables: string[];
  targetRoute: string;
}

export const SERVICE_OFFERINGS: ServiceOfferingSummary[] = [
  {
    id: "starter",
    planName: "Starter Membership",
    price: "₹0",
    billingCycle: "Free forever",
    summary: "Core technical learning tracks, roadmaps, and trial placement resources.",
    deliverables: [
      "Curated DSA, Python, Web Dev, Cloud, DevOps & AI/ML course modules",
      "Role-based upskilling roadmaps & progress checklists",
      "Starter quantitative & logical aptitude practice sets",
      "Basic resume checklist & 2 daily AI Career Mentor queries",
    ],
    targetRoute: "/Cources",
  },
  {
    id: "pro-monthly",
    planName: "Pro Monthly",
    price: "₹499",
    billingCycle: "Per month (billed monthly)",
    summary: "Full-access placement preparation suite with unlimited live AI Mock Interviews.",
    deliverables: [
      "Unlimited 1-on-1 live voice & video AI Mock Interviews with hiring scorecards",
      "Unlimited ATS Resume scoring, keyword gap detection & bullet-point rewrites",
      "Complete company-specific aptitude drills & HR STAR answer feedback",
      "24/7 priority AI technical mentor across coding and system design",
    ],
    targetRoute: "/mock-interview",
  },
  {
    id: "pro-quarterly",
    planName: "Pro Quarterly",
    price: "₹1,299",
    billingCycle: "Per 3 months (₹433/month effective)",
    summary: "90-day placement sprint covering screening, technical, system design, and HR rounds.",
    deliverables: [
      "Everything in Pro Monthly for 90 continuous days (save ₹198 vs monthly)",
      "Multi-round mock interview series (DSA, System Design & Behavioral HR)",
      "Unlimited job-specific resume tailoring across target roles",
      "90-day placement readiness milestone tracking & downloadable summaries",
    ],
    targetRoute: "/#pricing",
  },
];
