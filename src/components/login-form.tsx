"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole, Mail, User } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { ADMIN_DEMO } from "@/lib/content";

export default function LoginForm() {
  const { t } = useI18n();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: mode, ...form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t("msg.error"));
      router.push(data.user.role === "admin" ? "/admin" : "/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("msg.error"));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="card p-5 sm:p-7 md:p-9">
        <div className="mb-6 flex rounded-xl bg-slate-100 p-1">
          {(["login", "register"] as const).map((m) => (
            <button key={m} onClick={() => { setMode(m); setError(""); }} className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition ${mode === m ? "bg-white text-[#0b2545] shadow-sm" : "text-slate-500"}`}>
              {m === "login" ? t("auth.login") : t("auth.signup")}
            </button>
          ))}
        </div>
        <h1 className="text-2xl font-extrabold text-[#0b2545]">{mode === "login" ? t("auth.welcome") : t("auth.create")}</h1>
        <p className="mt-2 text-sm text-muted">{mode === "login" ? t("dash.orders") : t("dash.newOrder")} — LekhaLab</p>
        <form onSubmit={submit} className="mt-7 space-y-4">
          {mode === "register" && (
            <>
              <label className="block"><span className="label">{t("auth.name")}</span><div className="relative"><User className="absolute left-3 top-3 h-4 w-4 text-slate-400" /><input className="input !pl-10" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div></label>
              <label className="block"><span className="label">{t("order.phone")}</span><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+8801XXXXXXXXX" /></label>
            </>
          )}
          <label className="block"><span className="label">{t("auth.email")}</span><div className="relative"><Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" /><input type="email" className="input !pl-10" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div></label>
          <label className="block"><span className="label">{t("auth.password")}</span><div className="relative"><LockKeyhole className="absolute left-3 top-3 h-4 w-4 text-slate-400" /><input type="password" minLength={6} className="input !pl-10" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></div></label>
          {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <button disabled={sending} className="btn btn-primary w-full">{sending ? t("common.loading") : mode === "login" ? t("auth.loginBtn") : t("auth.signupBtn")}</button>
        </form>
        <p className="mt-5 text-center text-xs text-slate-500">{mode === "login" ? t("auth.noAccount") : t("auth.haveAccount")} <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }} className="font-bold text-emerald-700 hover:underline">{mode === "login" ? t("auth.signup") : t("auth.login")}</button></p>
      </div>
      <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-xs text-slate-500">
        <p className="font-semibold text-slate-600">Demo admin access / ডেমো অ্যাডমিন</p>
        <p className="mt-1">{ADMIN_DEMO.email} · {ADMIN_DEMO.password}</p>
      </div>
    </div>
  );
}
