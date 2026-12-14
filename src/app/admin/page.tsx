import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AdminContent from "@/components/admin-content";
import { getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin Panel — LekhaLab", robots: { index: false, follow: false } };

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/dashboard");
  return <AdminContent />;
}
