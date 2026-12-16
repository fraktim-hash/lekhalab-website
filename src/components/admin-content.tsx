"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, ClipboardList, CreditCard, Download, LayoutDashboard, RefreshCw, Send, Settings2, UploadCloud, Users } from "lucide-react";
import { useI18n, pick } from "@/lib/i18n";
import { SERVICE_OPTIONS } from "@/lib/content";
import type { PriceRow } from "@/db/schema";

type OrderRow = { id: number; userId?: number; client?: string; orderCode: string; name: string; email: string; service: string; topic: string; deadline: string; status: string; paymentStatus: string; quotedPrice: number; createdAt: string };
type Detail = {
  order: OrderRow & { phone: string; instructions: string; quantity: string };
  files: { id: number; originalName: string; uploaderRole: string }[];
  messages: { id: number; senderRole: string; body: string; createdAt: string }[];
  payments: { id: number; method: string; trxId: string; amount: number; status: string; createdAt: string }[];
  revisions: { id: number; note: string; status: string }[];
  client: { name: string; email: string } | null;
};
type Payment = { id: number; orderId: number; method: string; trxId: string; amount: number; status: string; createdAt: string };

const STATUSES = ["pending", "in_progress", "delivered", "completed"];

export default function AdminContent() {
  const { t, lang } = useI18n();
  const [tab, setTab] = useState("overview");
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [packages, setPackages] = useState<PriceRow[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [reply, setReply] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  const [quote, setQuote] = useState("");

  const refresh = useCallback(async () => {
    try {
      const [o, p, pr] = await Promise.all([
        fetch("/api/orders").then((r) => r.json()),
        fetch("/api/payments").then((r) => r.json()),
        fetch("/api/pricing").then((r) => r.json()),
      ]);
      setOrders(o.orders || []);
      setPayments(p.payments || []);
      setPackages(pr.packages || []);
      setSelected((prev) => prev ?? (o.orders?.[0]?.id ?? null));
    } catch { /* ignore */ }
  }, []);

  const loadDetail = useCallback(async (id: number) => {
    const res = await fetch(`/api/orders/${id}`);
    if (res.ok) {
      const d = await res.json();
      setDetail(d);
      setQuote(String(d.order.quotedPrice || ""));
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);
  useEffect(() => { if (selected) loadDetail(selected); }, [selected, loadDetail]);

  const patchOrder = async (patch: Record<string, string | number>) => {
    if (!selected) return;
    const res = await fetch(`/api/orders/${selected}`, {
      method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(patch),
    });
    if (res.ok) { loadDetail(selected); refresh(); setNotice(t("msg.submitted")); }
    else setNotice(t("msg.error"));
  };

  const sendReply = async (e: FormEvent) => {
    e.preventDefault();
    if (!selected || !reply.trim()) return;
    const res = await fetch(`/api/orders/${selected}/messages`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: reply }) });
    if (res.ok) { setReply(""); loadDetail(selected); setNotice(t("msg.submitted")); }
  };

  const uploadDeliverable = async (file: File) => {
    if (!selected) return;
    const body = new FormData();
    body.append("file", file);
    const res = await fetch(`/api/orders/${selected}/files`, { method: "POST", body });
    if (res.ok) { loadDetail(selected); setNotice(t("msg.submitted")); }
    else setNotice(t("msg.error"));
  };

  const setPaymentStatus = async (id: number, status: string) => {
    const res = await fetch("/api/payments", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
    if (res.ok) { refresh(); if (selected) loadDetail(selected); setNotice(t("msg.submitted")); }
  };

  const savePricing = async () => {
    setSaving(true);
    const res = await fetch("/api/pricing", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ packages }) });
    if (res.ok) { const d = await res.json(); setPackages(d.packages); setNotice(t("admin.pricingSaved")); }
    setSaving(false);
  };

  const label = (s: string) => SERVICE_OPTIONS.find((x) => x.value === s) ? pick(lang, SERVICE_OPTIONS.find((x) => x.value === s)!.bn, SERVICE_OPTIONS.find((x) => x.value === s)!.en) : s;
  const nav = [
    ["overview", t("admin.overview"), LayoutDashboard], ["orders", t("admin.allOrders"), ClipboardList],
    ["pricing", t("admin.pricing"), Settings2], ["payments", t("admin.payments"), CreditCard],
  ] as const;

  return (
    <div className="container-x py-8 md:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><span className="eyebrow">LekhaLab</span><h1 className="mt-2 text-2xl font-extrabold text-[#0b2545] sm:text-3xl">{t("admin.title")}</h1></div>
        <button onClick={refresh} className="btn btn-outline btn-sm"><RefreshCw className="h-4 w-4" />{pick(lang, "রিফ্রেশ", "Refresh")}</button>
      </div>
      {notice && <div onClick={() => setNotice("")} className="mt-5 cursor-pointer rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice} ✕</div>}

      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={ClipboardList} label={t("admin.totalOrders")} value={String(orders.length)} />
        <Stat icon={CheckCircle2} label={t("admin.pendingOrders")} value={String(orders.filter((o) => o.status === "pending").length)} />
        <Stat icon={CreditCard} label={t("admin.revenue")} value={`৳${payments.filter((p) => p.status === "paid").reduce((s, p) => s + p.amount, 0).toLocaleString()}`} />
        <Stat icon={Users} label={t("admin.users")} value={String(new Set(orders.filter((o) => o.userId).map((o) => o.userId)).size || orders.length)} />
      </div>

      <div className="mt-7 flex gap-1 overflow-x-auto border-b border-slate-200">
        {nav.map(([key, title, Icon]) => (
          <button key={key} onClick={() => setTab(key)} className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-bold ${tab === key ? "border-emerald-600 text-emerald-700" : "border-transparent text-slate-500"}`}><Icon className="h-4 w-4" />{title}</button>
        ))}
      </div>

      {(tab === "overview" || tab === "orders") && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[340px_1fr]">
          <aside className="card max-h-[420px] overflow-y-auto lg:max-h-[700px]">
            <div className="sticky top-0 z-10 border-b border-slate-100 bg-white px-4 py-3 text-sm font-bold">{t("admin.allOrders")}</div>
            {orders.length === 0 && <p className="p-4 text-sm text-muted">{t("admin.noOrders")}</p>}
            {orders.map((o) => (
              <button key={o.id} onClick={() => setSelected(o.id)} className={`w-full border-b border-slate-100 px-4 py-3 text-left ${selected === o.id ? "bg-emerald-50" : "hover:bg-slate-50"}`}>
                <div className="flex items-center justify-between"><span className="text-xs font-bold text-[#0b2545]">{o.orderCode}</span><span className="text-[10px] text-slate-400">{new Date(o.createdAt).toLocaleDateString()}</span></div>
                <p className="mt-1 truncate text-sm text-slate-700">{o.name || o.client || "Guest"} · {label(o.service)}</p>
                <p className="mt-1 flex items-center gap-2 text-[11px]"><span className={`chip ${o.status === "delivered" ? "chip-green" : o.status === "in_progress" ? "chip-blue" : "chip-amber"}`}>{t(`dash.status.${o.status}`)}</span><span className={o.paymentStatus === "paid" ? "text-emerald-700" : "text-amber-700"}>{t(`dash.pay.${o.paymentStatus}`)}</span></p>
              </button>
            ))}
          </aside>
          <section className="card p-5 md:p-6">
            {!detail ? <p className="py-16 text-center text-sm text-muted">{t("dash.selectOrder")}</p> : (
              <>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div><h2 className="text-xl font-extrabold text-[#0b2545]">{detail.order.orderCode}</h2>
                    <p className="mt-1 text-sm text-muted">{detail.client?.name || detail.order.name} · {detail.client?.email || detail.order.email} · {detail.order.phone}</p></div>
                  <a href={`mailto:${detail.client?.email || detail.order.email}`} className="btn btn-outline btn-sm">{pick(lang, "ইমেইল পাঠান", "Email client")}</a>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <Info label={t("dash.service")} value={label(detail.order.service)} />
                  <Info label={t("dash.deadline")} value={detail.order.deadline} />
                  <Info label={t("order.topic")} value={detail.order.topic} />
                  <Info label={t("order.quantity")} value={detail.order.quantity || "—"} />
                  <div className="sm:col-span-2"><Info label={t("order.instructions")} value={detail.order.instructions || "—"} /></div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="block"><span className="label">{t("admin.updateStatus")}</span>
                    <select className="select" value={detail.order.status} onChange={(e) => patchOrder({ status: e.target.value })}>{STATUSES.map((s) => <option key={s} value={s}>{t(`dash.status.${s}`)}</option>)}</select></label>
                  <label className="block"><span className="label">{pick(lang, "কোটেড প্রাইস (৳)", "Quoted price (BDT)")}</span>
                    <div className="flex gap-2"><input type="number" min={0} className="input" value={quote} onChange={(e) => setQuote(e.target.value)} /><button onClick={() => patchOrder({ quotedPrice: Number(quote) || 0 })} className="btn btn-primary btn-sm">{t("common.save")}</button></div></label>
                </div>

                <div className="mt-6">
                  <h3 className="text-sm font-bold text-[#0b2545]">{t("admin.uploadDeliverable")}</h3>
                  <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 px-4 py-5 text-sm font-semibold text-emerald-800"><UploadCloud className="h-5 w-5" />{pick(lang, "ফাইল বেছে নিন", "Choose a file")}<input type="file" className="hidden" onChange={(e) => e.target.files?.[0] && uploadDeliverable(e.target.files[0])} /></label>
                  <ul className="mt-3 space-y-2">
                    {detail.files.map((f) => (
                      <li key={f.id} className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs">
                        <span className="chip chip-slate">{f.uploaderRole}</span><span className="min-w-0 flex-1 truncate">{f.originalName}</span>
                        <a href={`/api/files/${f.id}`} className="text-emerald-700"><Download className="h-4 w-4" /></a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h3 className="text-sm font-bold text-[#0b2545]">{t("dash.messages")}</h3>
                  <div className="mt-3 max-h-52 space-y-2 overflow-y-auto rounded-xl bg-slate-50 p-3">
                    {detail.messages.map((m) => <p key={m.id} className="text-xs"><b className="text-[#0b2545]">{m.senderRole}:</b> {m.body}</p>)}
                  </div>
                  <form onSubmit={sendReply} className="mt-3 flex gap-2"><input className="input" value={reply} onChange={(e) => setReply(e.target.value)} placeholder={t("admin.reply")} /><button className="btn btn-primary !px-4"><Send className="h-4 w-4" /></button></form>
                </div>

                <div className="mt-6">
                  <h3 className="text-sm font-bold text-[#0b2545]">{t("dash.revisions")}</h3>
                  {detail.revisions.length === 0 ? <p className="mt-2 text-sm text-muted">{t("common.none")}</p> : detail.revisions.map((r) => <p key={r.id} className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">{r.note}</p>)}
                </div>

                <div className="mt-6">
                  <h3 className="text-sm font-bold text-[#0b2545]">{t("dash.payHistory")}</h3>
                  {detail.payments.length === 0 && <p className="mt-2 text-sm text-muted">{t("common.none")}</p>}
                  {detail.payments.map((p) => (
                    <div key={p.id} className="mt-2 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 px-3 py-2 text-xs">
                      <b>{p.method}</b><span className="text-slate-500">{p.trxId}</span><span>৳{p.amount}</span>
                      <select className="select ml-auto !w-auto !py-1 !text-xs" value={p.status} onChange={(e) => setPaymentStatus(p.id, e.target.value)}><option value="pending">pending</option><option value="paid">paid</option><option value="refunded">refunded</option><option value="rejected">rejected</option></select>
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>
        </div>
      )}

      {tab === "pricing" && (
        <div className="mt-6">
          <p className="mb-5 text-sm text-muted">{t("admin.feeNote")}</p>
          <div className="grid gap-5 lg:grid-cols-3">
            {packages.map((p, i) => (
              <div key={p.id} className="card p-5">
                <h3 className="font-bold text-[#0b2545]">{p.titleEn}</h3>
                <div className="mt-4 space-y-3">
                  <label className="block"><span className="label">Price (BDT)</span><input type="number" min={0} className="input" value={p.price} onChange={(e) => setPackages(packages.map((x, j) => j === i ? { ...x, price: Number(e.target.value) } : x))} /></label>
                  <label className="block"><span className="label">Title (BN)</span><input className="input" value={p.titleBn} onChange={(e) => setPackages(packages.map((x, j) => j === i ? { ...x, titleBn: e.target.value } : x))} /></label>
                  <label className="block"><span className="label">Title (EN)</span><input className="input" value={p.titleEn} onChange={(e) => setPackages(packages.map((x, j) => j === i ? { ...x, titleEn: e.target.value } : x))} /></label>
                  <label className="block"><span className="label">Subtitle (BN)</span><input className="input" value={p.subtitleBn} onChange={(e) => setPackages(packages.map((x, j) => j === i ? { ...x, subtitleBn: e.target.value } : x))} /></label>
                  <label className="block"><span className="label">Subtitle (EN)</span><input className="input" value={p.subtitleEn} onChange={(e) => setPackages(packages.map((x, j) => j === i ? { ...x, subtitleEn: e.target.value } : x))} /></label>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="h-4 w-4 accent-emerald-600" checked={p.featured} onChange={(e) => setPackages(packages.map((x, j) => j === i ? { ...x, featured: e.target.checked } : x))} /> Featured</label>
                </div>
              </div>
            ))}
          </div>
          <button onClick={savePricing} disabled={saving} className="btn btn-primary mt-6">{saving ? t("common.loading") : t("admin.savePrice")}</button>
        </div>
      )}

      {tab === "payments" && (
        <div className="card mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="p-4">ID</th><th className="p-4">{pick(lang, "অর্ডার", "Order")}</th><th className="p-4">Method</th><th className="p-4">TRX ID</th><th className="p-4">{t("dash.amount")}</th><th className="p-4">{t("common.status")}</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {payments.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-muted">{t("common.none")}</td></tr>}
              {payments.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="p-4 font-semibold">#{p.id}</td>
                  <td className="p-4"><button className="font-bold text-emerald-700" onClick={() => { setSelected(p.orderId); setTab("orders"); }}>{orders.find((o) => o.id === p.orderId)?.orderCode || `#${p.orderId}`}</button></td>
                  <td className="p-4">{p.method}</td><td className="p-4 text-slate-500">{p.trxId}</td><td className="p-4 font-semibold">৳{p.amount}</td>
                  <td className="p-4"><select className="select !w-auto !py-1 !text-xs" value={p.status} onChange={(e) => setPaymentStatus(p.id, e.target.value)}><option value="pending">pending</option><option value="paid">paid</option><option value="refunded">refunded</option><option value="rejected">rejected</option></select></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof CheckCircle2; label: string; value: string }) {
  return <div className="card flex items-center gap-4 p-5"><span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><Icon className="h-5 w-5" /></span><div><p className="text-xs text-muted">{label}</p><p className="text-xl font-extrabold text-[#0b2545]">{value}</p></div></div>;
}
function Info({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl bg-slate-50 p-3"><p className="text-[11px] font-semibold text-slate-500">{label}</p><p className="mt-1 text-sm text-[#0b2545]">{value}</p></div>;
}
