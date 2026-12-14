import type { Metadata } from "next";
import LoginForm from "@/components/login-form";

export const metadata: Metadata = { title: "Login / Sign Up — LekhaLab" };

export default function LoginPage() {
  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-14">
      <div className="container-x py-6"><LoginForm /></div>
    </section>
  );
}
