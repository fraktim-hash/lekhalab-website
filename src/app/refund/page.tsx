import type { Metadata } from "next";
import { LegalContent } from "@/components/pages-content";

export const metadata: Metadata = { title: "Refund Policy — LekhaLab" };
export default function RefundPage() { return <LegalContent type="refund" />; }
