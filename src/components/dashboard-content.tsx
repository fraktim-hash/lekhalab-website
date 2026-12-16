"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, CheckCircle2, Clock3, Download, FileText, MessageSquare, Plus, Send, UploadCloud } from "lucide-react";
import { useI18n, pick } from "@/lib/i18n";
import { PAYMENT_METHODS, SERVICE_OPTIONS } from "@/lib/content";

type OrderRow = {
  id: number; orderCode: string; service: string; topic: string; deadline: string;
  status: string; paymentStatus: string; quotedPrice: number; createdAt: string;
};
type FileRow = { id: number; originalName: string; uploaderRole: string; size: number; createdAt: string };
type Msg = { id: number; senderRole: string; body: string; createdAt: string };
type Pay = { id: number; method: string; trxId: string; amount: number; status: string; createdAt: string };
type Rev = { id: number; note: string; status: string; createdAt: string };
type Detail = { order: OrderRow & { instructions: string; quantity: string; name: string; email: string }; files: FileRow[]; messages: Msg[]; payments: Pay[]; revisions: Rev[] };

const serviceLabel = (value: string, lang: "bn" | "en") => SERVICE_OPTIONS.find((s) => s.value === value) ? pick(lang, SERVICE_OPTIONS.find((s) => s.value === value)!.bn, SERVICE_OPTIONS.find((s) => s.value === value)!.en) : value;

export default function DashboardContent() {
  const { t, lang } = useI18n();
  const [name, setName] = useState("");
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [tab, setTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");
  const [message, setMessage] = useState("");
  const [revision, setRevision] = useState("");
  const [pay, setPay] = useState({ method: "bKash", trxId: "", amount: "", note: "" });
  const [review, setReview] = useState({ rating: 5, body: "" });
  const [uploading, setUploading] = useState(false);

  const loadOrders = useCallback(async () => {
    try {
      const [o, me] = await Promise.all([fetch("/api/orders").then((r) => r.json()), fetch("/api/auth/me").then((r) => r.json())]);
      setOrders(o.orders || []);
      setName(me.user?.name || "");
      setSelected((prev) => prev ?? (o.orders?.[0]?.id ?? null));
    } catch { /* ignore */ } finally { setLoading(false); }
  }, []);

  const loadDetail = useCallback(async (id: number) => {
    try {
      const res = await fetch(`/api/orders/${id}`);
      if (res.ok) setDetail(await res.json());
    } catch { /* ignore */ }
  }, []);

  useEffect(() => { loadOrders(); }, [loadOrders]);
  useEffect(() => { if (selected) loadDetail(selected); }, [selected, loadDetail]);

  const sendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!selected || !message.trim()) return;
    const res = await fetch(`/api/orders/${selected}/messages`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: message }) });
    if (res.ok) { setMessage(""); loadDetail(selected); setNotice(t("msg.submitted")); }
  };

  const requestRevision = async (e: FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    const res = await fetch(`/api/orders/${selected}/revision`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ note: revision }) });
    if (res.ok) { setRevision(""); loadDetail(selected); setNotice(t("msg.submitted")); }
    else setNotice(t("msg.error"));
  };

  const submitPayment = async (e: FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    const res = await fetch("/api/payments", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...pay, orderId: selected }) });
    if (res.ok) { setPay({ method: "bKash", trxId: "", amount: "", note: "" }); loadDetail(selected); loadOrders(); setNotice(t("msg.submitted")); }
    else setNotice(t("msg.error"));
  };

  const submitReview = async (e: FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    const res = await fetch("/api/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderId: selected, ...review }) });
    if (res.ok) { setNotice(t("dash.reviewThanks")); setReview({ rating: 5, body: "" }); }
    else setNotice(t("msg.error"));
  };

  const uploadFile = async (file: File) => {
    if (!selected) return;
    setUploading(true);
    const body = new FormData();
    body.append("file", file);
    const res = await fetch(`/api/orders/${selected}/files`, { method: "POST", body });
    if (res.ok) loadDetail(selected);
    else setNotice(t("msg.error"));
    setUploading(false);
  };

  const statusKey = (s: string) => `dash.status.${s}`;
  const payKey = (s: string) => `dash.pay.${s}`;

  return (
    <div className="container-x py-8 md:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">{t("nav.dashboard")}</span>
          <h1 className="mt-2 text-2xl font-extrabold text-[#0b2545] sm:text-3xl">{t("dash.title")}</h1>
          {name && <p className="mt-1 text-sm text-muted">{t("dash.welcome")}, {name}!</p>}
        </div>
        <Link href="/order" className="btn btn-primary btn-sm"><Plus className="h-4 w-4" />{t("dash.newOrder")}</Link>
      </div>

      {notice && <div onClick={() => setNotice("")} className="mt-5 cursor-pointer rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">{notice} ✕</div>}

      <div className="mt-8 grid gap-6 lg:grid-cols-[300px_1fr]">
        <aside className="card h-fit overflow-hidden">
          <div className="border-b border-slate-100 px-5 py-4 text-sm font-bold text-[#0b2545]">{t("dash.orders")} ({orders.length})</div>
          {loading ? <p className="p-5 text-sm text-muted">{t("common.loading")}</p> : orders.length === 0 ? (
            <div className="p-5 text-sm text-muted">{t("dash.noOrders")}<Link href="/order" className="mt-3 block font-bold text-emerald-700">{t("dash.newOrder")} →</Link></div>
          ) : (
            <div className="max-h-[620px] divide-y divide-slate-100 overflow-y-auto">
              {orders.map((o) => (
                <button key={o.id} onClick={() => { setSelected(o.id); setTab("overview"); }} className={`w-full px-5 py-4 text-left transition ${selected === o.id ? "bg-emerald-50" : "hover:bg-slate-50"}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0b2545]">{o.orderCode}</span>
                    <span className={`chip ${o.status === "delivered" || o.status === "completed" ? "chip-green" : o.status === "in_progress" ? "chip-blue" : "chip-amber"}`}>{t(statusKey(o.status))}</span>
                  </div>
                  <p className="mt-1 truncate text-sm font-semibold text-slate-700">{serviceLabel(o.service, lang)}</p>
                  <p className="mt-0.5 truncate text-xs text-muted">{o.topic}</p>
                </button>
              ))}
            </div>
          )}
        </aside>

        <section className="card min-h-[420px]">
          {!selected || !detail ? (
            <div className="grid h-full min-h-[400px] place-items-center p-8 text-center text-sm text-muted">{t("dash.selectOrder")}</div>
          ) : (
            <>
              <div className="border-b border-slate-100 p-5 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl font-extrabold text-[#0b2545]">{detail.order.orderCode}</h2>
                      <span className={`chip ${detail.order.paymentStatus === "paid" ? "chip-green" : "chip-amber"}`}>{t(payKey(detail.order.paymentStatus))}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted">{serviceLabel(detail.order.service, lang)} · {detail.order.topic}</p>
                  </div>
                  <div className="text-xs text-slate-500 sm:text-right">
                    <p>{t("dash.deadline")}: <b className="text-[#0b2545]">{detail.order.deadline}</b></p>
                    <p className="mt-1">{t("common.date")}: {new Date(detail.order.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="mt-5 flex gap-1 overflow-x-auto border-b border-slate-100">
                  {[
                    ["overview", t("common.details")], ["files", t("dash.files")], ["messages", t("dash.messages")],
                    ["payment", t("dash.payment")], ["revision", t("dash.revisions")],
                    ...(["delivered", "completed"].includes(detail.order.status) ? [["review", t("dash.review")]] : []),
                  ].map(([key, label]) => (
                    <button key={key} onClick={() => setTab(key)} className={`whitespace-nowrap border-b-2 px-3 py-2.5 text-xs font-bold transition ${tab === key ? "border-emerald-600 text-emerald-700" : "border-transparent text-slate-500 hover:text-slate-800"}`}>{label}</button>
                  ))}
                </div>
              </div>

              <div className="p-5 md:p-6">
                {tab === "overview" && (
                  <div>
                    <h3 className="text-sm font-bold text-[#0b2545]">{t("dash.timeline")}</h3>
                    <div className="mt-6 flex items-start">
                      {["pending", "in_progress", "delivered"].map((step, i) => {
                        const done = ["pending", "in_progress", "delivered", "completed"].indexOf(detail.order.status) >= i;
                        return (
                          <div key={step} className="relative flex flex-1 flex-col items-center text-center">
                            {i > 0 && <div className={`absolute right-1/2 top-[6px] h-0.5 w-full ${done ? "bg-emerald-500" : "bg-slate-200"}`} />}
                            <span className={`progress-dot relative z-10 ${done ? "done" : ""}`} />
                            <span className={`mt-3 text-xs font-semibold ${done ? "text-emerald-700" : "text-slate-400"}`}>{t(statusKey(step))}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      <Info label={t("order.quantity")} value={detail.order.quantity || "—"} />
                      <Info label={t("dash.payment")} value={`${t(payKey(detail.order.paymentStatus))}${detail.order.quotedPrice ? ` · ৳${detail.order.quotedPrice}` : ""}`} />
                      <div className="sm:col-span-2"><Info label={t("order.instructions")} value={detail.order.instructions || "—"} /></div>
                    </div>
                  </div>
                )}

                {tab === "files" && (
                  <div>
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 px-4 py-5 text-sm font-semibold text-[#0b2545] hover:border-emerald-400">
                      <UploadCloud className="h-5 w-5 text-emerald-600" /> {uploading ? t("common.loading") : pick(lang, "অতিরিক্ত ফাইল আপলোড করুন", "Upload an additional file")}
                      <input type="file" className="hidden" onChange={(e) => e.target.files?.[0] && uploadFile(e.target.files[0])} />
                    </label>
                    {[["dash.deliverables", "admin"], ["dash.myFiles", "user"]].map(([title, role]) => {
                      const list = detail.files.filter((f) => f.uploaderRole === role);
                      return (
                        <div key={role} className="mt-7">
                          <h3 className="text-sm font-bold text-[#0b2545]">{t(title)}</h3>
                          {list.length === 0 ? <p className="mt-2 text-sm text-muted">{t("dash.noFiles")}</p> : (
                            <ul className="mt-3 space-y-2">
                              {list.map((f) => (
                                <li key={f.id} className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-2.5">
                                  <FileText className="h-5 w-5 shrink-0 text-emerald-600" />
                                  <span className="min-w-0 flex-1 truncate text-sm text-slate-700">{f.originalName}</span>
                                  <span className="hidden text-xs text-slate-400 sm:block">{(f.size / 1024).toFixed(0)} KB</span>
                                  <a href={`/api/files/${f.id}`} className="btn btn-outline btn-sm !px-2.5"><Download className="h-4 w-4" /></a>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {tab === "messages" && (
                  <div>
                    <div className="max-h-[380px] space-y-3 overflow-y-auto rounded-xl bg-slate-50 p-4">
                      {detail.messages.length === 0 && <p className="text-sm text-muted">{t("dash.noMessages")}</p>}
                      {detail.messages.map((m) => (
                        <div key={m.id} className={`max-w-[85%] rounded-xl px-4 py-3 text-sm ${m.senderRole === "user" ? "ml-auto bg-emerald-600 text-white" : m.senderRole === "admin" ? "bg-[#0b2545] text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"}`}>
                          <p className="whitespace-pre-wrap leading-relaxed">{m.body}</p>
                          <p className={`mt-1 text-[10px] ${m.senderRole === "system" ? "text-slate-400" : "opacity-70"}`}>{new Date(m.createdAt).toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                    <form onSubmit={sendMessage} className="mt-4 flex gap-2">
                      <input className="input" value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t("dash.writeMsg")} />
                      <button className="btn btn-primary !px-4"><Send className="h-4 w-4" /></button>
                    </form>
                  </div>
                )}

                {tab === "payment" && (
                  <div className="grid gap-6 md:grid-cols-2">
                    <form onSubmit={submitPayment}>
                      <h3 className="text-sm font-bold text-[#0b2545]">{t("dash.payNow")}</h3>
                      <div className="mt-4 space-y-3">
                        <label className="block"><span className="label">{t("dash.payMethod")}</span><select className="select" value={pay.method} onChange={(e) => setPay({ ...pay, method: e.target.value })}>{PAYMENT_METHODS.map((m) => <option key={m.value} value={m.value}>{pick(lang, m.bn, m.en)}</option>)}</select></label>
                        <label className="block"><span className="label">{t("dash.trxId")}</span><input className="input" value={pay.trxId} onChange={(e) => setPay({ ...pay, trxId: e.target.value })} required minLength={4} placeholder="e.g. ABC123DEF4" /></label>
                        <label className="block"><span className="label">{t("dash.amount")}</span><input type="number" min={1} className="input" value={pay.amount} onChange={(e) => setPay({ ...pay, amount: e.target.value })} required placeholder="1000" /></label>
                        <label className="block"><span className="label">{t("dash.payNote")}</span><input className="input" value={pay.note} onChange={(e) => setPay({ ...pay, note: e.target.value })} /></label>
                        <button className="btn btn-primary w-full">{t("common.submit")}</button>
                      </div>
                    </form>
                    <div>
                      <h3 className="text-sm font-bold text-[#0b2545]">{t("dash.payHistory")}</h3>
                      <div className="mt-4 rounded-xl bg-emerald-50 p-4 text-xs leading-relaxed text-slate-700">
                        <p className="font-bold text-emerald-800">{pick(lang, "পেমেন্ট নির্দেশনা", "Payment instructions")}</p>
                        {PAYMENT_METHODS.map((m) => <p key={m.value} className="mt-1">{m.en}: {m.number}</p>)}
                      </div>
                      <ul className="mt-4 space-y-2">
                        {detail.payments.length === 0 && <li className="text-sm text-muted">{t("common.none")}</li>}
                        {detail.payments.map((p) => (
                          <li key={p.id} className="rounded-lg border border-slate-200 px-3 py-2 text-xs">
                            <div className="flex justify-between font-semibold text-[#0b2545]"><span>{p.method}</span><span>৳{p.amount}</span></div>
                            <p className="mt-1 text-slate-500">{p.trxId} · <span className={p.status === "paid" ? "text-emerald-700" : "text-amber-700"}>{t(payKey(p.status === "rejected" ? "unpaid" : p.status))}</span></p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {tab === "revision" && (
                  <div>
                    <form onSubmit={requestRevision}>
                      <h3 className="text-sm font-bold text-[#0b2545]">{t("dash.revision")}</h3>
                      <textarea className="textarea mt-4" minLength={5} value={revision} onChange={(e) => setRevision(e.target.value)} placeholder={t("dash.revisionNote")} />
                      <button className="btn btn-primary mt-3">{t("common.submit")}</button>
                    </form>
                    <ul className="mt-7 space-y-2">
                      {detail.revisions.map((r) => <li key={r.id} className="rounded-lg border border-slate-200 p-3 text-sm"><p>{r.note}</p><p className="mt-1 text-xs text-slate-500">{new Date(r.createdAt).toLocaleDateString()} · {r.status}</p></li>)}
                    </ul>
                  </div>
                )}

                {tab === "review" && (
                  <form onSubmit={submitReview} className="max-w-xl">
                    <h3 className="text-sm font-bold text-[#0b2545]">{t("dash.review")}</h3>
                    <p className="mt-2 text-xs text-muted">{pick(lang, "কেবল বাস্তব অভিজ্ঞতা শেয়ার করুন — সব রিভিউ অর্ডার যাচাইয়ের পর প্রকাশিত হয়।", "Share your genuine experience — every review is published only after order verification.")}</p>
                    <div className="mt-4 flex gap-2">
                      {[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} onClick={() => setReview({ ...review, rating: n })} className={`text-2xl ${n <= review.rating ? "text-amber-400" : "text-slate-300"}`}>★</button>)}
                    </div>
                    <textarea className="textarea mt-4" minLength={10} value={review.body} onChange={(e) => setReview({ ...review, body: e.target.value })} placeholder={t("dash.reviewBody")} />
                    <button className="btn btn-primary mt-3">{t("common.submit")}</button>
                  </form>
                )}
              </div>
            </>
          )}
        </section>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Trust icon={CheckCircle2} title={pick(lang, "মৌলিক কাজ", "Original work")} body={pick(lang, "প্রতিটি ফাইল যাচাইযোগ্য।", "Every file is check-ready.")} />
        <Trust icon={Clock3} title={pick(lang, "ডেডলাইন গ্যারান্টি", "Deadline guarantee")} body={pick(lang, "সময়মতো ডেলিভারি।", "On-time delivery, always.")} />
        <Trust icon={MessageSquare} title={pick(lang, "সরাসরি যোগাযোগ", "Direct support")} body={pick(lang, "যেকোনো প্রশ্নে মেসেজ করুন।", "Message us with any question.")} />
      </div>
      <Link href="/order" className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-emerald-700">{t("dash.newOrder")} <ArrowRight className="h-4 w-4" /></Link>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs font-semibold text-slate-500">{label}</p><p className="mt-1 text-sm leading-relaxed text-[#0b2545]">{value}</p></div>;
}
function Trust({ icon: Icon, title, body }: { icon: typeof Check; title: string; body: string }) {
  return <div className="card flex items-start gap-3 p-4"><Icon className="h-5 w-5 shrink-0 text-emerald-600" /><div><p className="text-sm font-bold text-[#0b2545]">{title}</p><p className="mt-1 text-xs text-muted">{body}</p></div></div>;
}
