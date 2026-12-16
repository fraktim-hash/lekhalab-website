"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type ChangeEvent, type DragEvent, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check, CheckCircle2, Copy, FileUp, LockKeyhole, ShieldCheck, Trash2, UploadCloud } from "lucide-react";
import { useI18n, pick } from "@/lib/i18n";
import { SERVICE_OPTIONS } from "@/lib/content";

const MAX_SIZE = 10 * 1024 * 1024;
const ALLOWED = ["sav", "xlsx", "xls", "csv", "pdf", "doc", "docx", "txt", "zip", "jpg", "jpeg", "png"];

export default function OrderForm() {
  const { t, lang } = useI18n();
  const params = useSearchParams();
  const preset = params.get("service") || "";
  const fileInput = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [orderCode, setOrderCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", service: preset, topic: "", deadline: "", quantity: "", instructions: "", agree: false,
  });

  const update = (key: string, value: string | boolean) => setForm((f) => ({ ...f, [key]: value }));

  const addFiles = (incoming: FileList | File[]) => {
    const list = Array.from(incoming);
    const valid = list.filter((f) => {
      const ext = f.name.split(".").pop()?.toLowerCase() || "";
      return ALLOWED.includes(ext) && f.size <= MAX_SIZE;
    });
    if (valid.length !== list.length) setErrors((e) => ({ ...e, files: t("order.fileType") + " " + t("order.filesHint") }));
    else setErrors((e) => ({ ...e, files: "" }));
    setFiles((prev) => [...prev, ...valid].slice(0, 8));
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = t("msg.required");
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = t("msg.required");
    if (form.phone.trim().length < 7) e.phone = t("msg.required");
    if (!form.service) e.service = t("msg.required");
    if (form.topic.trim().length < 3) e.topic = t("msg.required");
    if (!form.deadline) e.deadline = t("msg.required");
    if (!form.agree) e.agree = t("msg.required");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);
    try {
      const body = new FormData();
      Object.entries(form).forEach(([k, v]) => body.append(k, String(v)));
      files.forEach((f) => body.append("files", f));
      const res = await fetch("/api/orders", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t("msg.error"));
      setOrderCode(data.order.orderCode);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setErrors((x) => ({ ...x, submit: err instanceof Error ? err.message : t("msg.error") }));
    } finally {
      setSending(false);
    }
  };

  if (orderCode) {
    return (
      <div className="card mx-auto max-w-2xl p-6 text-center sm:p-8 md:p-12">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-700"><CheckCircle2 className="h-8 w-8" /></span>
        <h2 className="mt-6 text-2xl font-extrabold text-[#0b2545]">{t("order.success")}</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">{t("order.successDesc")}</p>
        <div className="mt-7 rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">{t("dash.orderId")}</p>
          <div className="mt-2 flex items-center justify-center gap-3">
            <span className="break-all text-xl font-extrabold tracking-wide text-[#0b2545] sm:text-2xl">{orderCode}</span>
            <button type="button" onClick={() => { navigator.clipboard.writeText(orderCode); setCopied(true); }} className="rounded-lg bg-white p-2 text-emerald-700 shadow-sm" aria-label="Copy"><Check className="h-4 w-4" /></button>
          </div>
          {copied && <p className="mt-1 text-xs text-emerald-700">{t("common.copied")}</p>}
        </div>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/dashboard" className="btn btn-primary">{t("order.track")} <ArrowRight className="h-4 w-4" /></Link>
          <button onClick={() => { setOrderCode(""); setForm({ name: "", email: "", phone: "", service: "", topic: "", deadline: "", quantity: "", instructions: "", agree: false }); setFiles([]); }} className="btn btn-outline">{t("order.another")}</button>
        </div>
        <p className="mt-6 text-xs text-slate-500">{pick(lang, "অ্যাকাউন্ট না থাকলে ড্যাশবোর্ডে যাওয়ার সময় সাইন আপ করুন — আপনার অর্ডার স্বয়ংক্রিয়ভাবে সংযুক্ত হবে।", "If you don't have an account, sign up from the dashboard — your order will be linked automatically.")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1.4fr_.9fr]">
      <div className="card p-5 sm:p-6 md:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={t("order.name")} error={errors.name}>
            <input className="input" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder={pick(lang, "আপনার পুরো নাম", "Your full name")} />
          </Field>
          <Field label={t("order.email")} error={errors.email}>
            <input type="email" className="input" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" />
          </Field>
          <Field label={t("order.phone")} error={errors.phone}>
            <input type="tel" className="input" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+880 1XXX-XXXXXX" />
          </Field>
          <Field label={t("order.service")} error={errors.service}>
            <select className="select" value={form.service} onChange={(e) => update("service", e.target.value)}>
              <option value="">{t("order.selectService")}</option>
              {SERVICE_OPTIONS.map((s) => <option key={s.value} value={s.value}>{pick(lang, s.bn, s.en)}</option>)}
            </select>
          </Field>
          <Field label={t("order.topic")} error={errors.topic} className="sm:col-span-2">
            <input className="input" value={form.topic} onChange={(e) => update("topic", e.target.value)} placeholder={pick(lang, "যেমন: গ্রাহক সন্তুষ্টি ও loyalty", "e.g. Customer satisfaction & loyalty")} />
          </Field>
          <Field label={t("order.deadline")} error={errors.deadline}>
            <input type="date" className="input" min={new Date().toISOString().slice(0, 10)} value={form.deadline} onChange={(e) => update("deadline", e.target.value)} />
          </Field>
          <Field label={t("order.quantity")}>
            <input className="input" value={form.quantity} onChange={(e) => update("quantity", e.target.value)} placeholder={pick(lang, "যেমন: ১২ পেজ / ৩০০০ শব্দ", "e.g. 12 pages / 3000 words")} />
          </Field>
        </div>
        <div className="mt-5">
          <Field label={t("order.instructions")}>
            <textarea className="textarea" value={form.instructions} onChange={(e) => update("instructions", e.target.value)} placeholder={pick(lang, "বিষয়বস্তু, ফরম্যাট, রেফারেন্স স্টাইল, ব্যবহৃত সফটওয়্যার ইত্যাদি লিখুন...", "Write about your topic, format, referencing style, software used, etc...")} />
          </Field>
        </div>
      </div>

      <div className="space-y-6">
        <div className="card p-6">
          <h3 className="flex items-center gap-2 font-bold text-[#0b2545]"><FileUp className="h-5 w-5 text-emerald-600" />{t("order.files")} <span className="text-xs font-normal text-slate-400">({t("common.optional")})</span></h3>
          <p className="mt-2 text-xs leading-relaxed text-muted">{t("order.filesHint")}</p>
          <div onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={onDrop}
            onClick={() => fileInput.current?.click()}
            className={`mt-4 cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-colors ${dragging ? "border-emerald-500 bg-emerald-50" : "border-slate-300 hover:border-emerald-400"}`}>
            <UploadCloud className="mx-auto h-8 w-8 text-emerald-600" />
            <p className="mt-2 text-sm font-semibold text-[#0b2545]">{t("order.drop")}</p>
            <p className="mt-1 text-xs text-slate-400">Max 10MB · up to 8 files</p>
            <input ref={fileInput} type="file" multiple className="hidden" accept=".sav,.xlsx,.xls,.csv,.pdf,.doc,.docx,.txt,.zip,.jpg,.jpeg,.png" onChange={(e: ChangeEvent<HTMLInputElement>) => { if (e.target.files) addFiles(e.target.files); e.target.value = ""; }} />
          </div>
          {errors.files && <p className="field-error">{errors.files}</p>}
          {files.length > 0 && (
            <ul className="mt-4 space-y-2">
              {files.map((f, i) => (
                <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs">
                  <span className="truncate font-medium text-slate-700">{f.name}</span>
                  <span className="flex items-center gap-2 text-slate-400">
                    {(f.size / 1024 / 1024).toFixed(1)}MB
                    <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))} className="text-red-500 hover:text-red-700"><Trash2 className="h-3.5 w-3.5" /></button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl bg-emerald-50 p-5 text-sm">
          <div className="flex items-start gap-2"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" /><p className="text-slate-700">{pick(lang, "আপনার ফাইল ও তথ্য সম্পূর্ণ গোপনীয়। কাজ শুরু হওয়ার আগে বাতিল করলে ১০০% রিফান্ড।", "Your files and information stay confidential. Cancel before work starts for a full refund.")}</p></div>
        </div>

        <div className="card p-5">
          <label className="flex items-start gap-3 text-xs leading-relaxed text-slate-600">
            <input type="checkbox" checked={form.agree} onChange={(e) => update("agree", e.target.checked)} className="mt-0.5 h-4 w-4 accent-emerald-600" />
            <span>{t("order.agree")} <Link href="/terms" className="text-emerald-700 underline">{t("footer.terms")}</Link> · <Link href="/privacy" className="text-emerald-700 underline">{t("footer.privacy")}</Link></span>
          </label>
          {errors.agree && <p className="field-error">{errors.agree}</p>}
          {errors.submit && <p className="field-error">{errors.submit}</p>}
          <button type="submit" disabled={sending} className="btn btn-primary mt-5 w-full">
            {sending ? t("common.loading") : t("order.submit")} {!sending && <ArrowRight className="h-4 w-4" />}
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-slate-400"><LockKeyhole className="h-3 w-3" />{pick(lang, "নিরাপদ ও এনক্রিপ্টেড সাবমিশন", "Secure, encrypted submission")}</p>
        </div>
      </div>
    </form>
  );
}

function Field({ label, error, className = "", children }: { label: string; error?: string; className?: string; children: ReactNode }) {
  return (
    <label className={`block ${className}`}>
      <span className="label">{label} <span className="text-red-500">*</span></span>
      {children}
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}
