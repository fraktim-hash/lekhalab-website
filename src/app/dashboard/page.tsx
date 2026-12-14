import type { Metadata } from "next";
import { redirect } from "next/navigation";
import DashboardContent from "@/components/dashboard-content";
import { getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Client Dashboard — LekhaLab", robots: { index: false, follow: false } };

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  return <DashboardContent />;
}
