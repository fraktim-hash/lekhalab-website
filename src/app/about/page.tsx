import type { Metadata } from "next";
import { AboutContent } from "@/components/pages-content";

export const metadata: Metadata = {
  title: "About Us — LekhaLab",
  description: "Learn about LekhaLab's mission and values: reliable, confidential academic support for students and researchers in Bangladesh.",
};

export default function AboutPage() {
  return <AboutContent />;
}
