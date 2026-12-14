import type { Metadata } from "next";
import { LegalContent } from "@/components/pages-content";

export const metadata: Metadata = { title: "Privacy Policy — LekhaLab" };
export default function PrivacyPage() { return <LegalContent type="privacy" />; }
