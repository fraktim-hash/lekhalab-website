import type { Metadata } from "next";
import { ContactContent } from "@/components/pages-content";

export const metadata: Metadata = {
  title: "Contact — WhatsApp, Messenger, Email & Phone",
  description: "Contact LekhaLab on WhatsApp, Messenger, email or phone for free consultation on assignment writing and SPSS/SmartPLS analysis.",
};

export default function ContactPage() {
  return <ContactContent />;
}
