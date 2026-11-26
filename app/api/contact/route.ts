import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { BUSINESS_INFO } from "@/app/lib/businessInfo";

const contactInquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(20, "Phone number must be 20 characters or fewer.")
    .optional()
    .or(z.literal("")),
  topic: z.enum([
    "Membership & Billing",
    "AI Mock Interview Support",
    "Refund / Cancellation Request",
    "Campus / Placement Partnership",
    "Privacy & Safety Inquiry",
    "General Support",
  ]),
  message: z
    .string()
    .trim()
    .min(10, "Please include at least 10 characters describing how we can help.")
    .max(2000, "Message must be 2,000 characters or fewer."),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactInquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          error: firstIssue?.message || "Please check your inquiry details.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const ticketId = `LX-${randomCode}`;
    const receivedAt = new Date().toISOString();

    return NextResponse.json(
      {
        ok: true,
        ticketId,
        receivedAt,
        supportEmail: BUSINESS_INFO.email,
        supportPhone: BUSINESS_INFO.phoneDisplay,
        message: `Thank you, ${parsed.data.name}. Your inquiry (${ticketId}) has been logged for ${BUSINESS_INFO.legalName}. Our team responds within 24 business hours.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
