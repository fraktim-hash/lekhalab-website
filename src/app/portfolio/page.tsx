import type { Metadata } from "next";
import PortfolioContent from "@/components/portfolio-content";

export const metadata: Metadata = {
  title: "Sample Work — Blurred Analysis Samples",
  description: "Blurred sample outputs of thesis chapters, SPSS analysis, SmartPLS PLS-SEM models and academic reports.",
};

export default function PortfolioPage() {
  return <PortfolioContent />;
}
