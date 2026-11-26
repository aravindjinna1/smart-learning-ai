import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us | Learnexa AI",
  description:
    "Contact Learnexa AI in Hyderabad, Telangana, India at +91 8106023616 or learnexaai@gmail.com for placement prep support, billing, and partnerships.",
};

export default function ContactPage() {
  return <ContactClient />;
}
