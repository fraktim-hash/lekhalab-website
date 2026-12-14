import type { Metadata } from "next";
import { LegalContent } from "@/components/pages-content";

export const metadata: Metadata = { title: "Terms & Conditions — LekhaLab" };
export default function TermsPage() { return <LegalContent type="terms" />; }
