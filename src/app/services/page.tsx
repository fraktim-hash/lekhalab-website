import type { Metadata } from "next";
import ServicesContent from "@/components/services-content";

export const metadata: Metadata = {
  title: "Services — Assignment, SPSS & SmartPLS Help",
  description: "Assignment writing, SPSS data analysis Bangladesh, SmartPLS PLS-SEM, bootstrapping and Chapter 4 report writing for students and researchers.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
