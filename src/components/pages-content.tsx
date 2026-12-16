"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, HeartHandshake, LockKeyhole, Mail, MessageCircle, MessageSquare, Phone, Target } from "lucide-react";
import { useI18n, pick } from "@/lib/i18n";
import { CONTACT, FAQS } from "@/lib/content";

export function AboutContent() {
  const { t, lang } = useI18n();
  return (
    <>
      <section className="bg-gradient-to-br from-[#071a30] via-[#0b2545] to-[#124268] text-white">
        <div className="container-x py-14 md:py-20">
          <span className="eyebrow !text-emerald-400">{t("about.eyebrow")}</span>
          <h1 className="mt-4 max-w-3xl text-[clamp(2rem,5vw,3.2rem)] font-extrabold leading-tight">{t("about.title")}</h1>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-base leading-relaxed text-slate-700 sm:text-lg">{t("about.p1")}</p>
            <p className="mt-5 leading-relaxed text-muted">{t("about.p2")}</p>
            <div className="mt-8 rounded-2xl bg-emerald-50 p-6">
              <Target className="h-6 w-6 text-emerald-700" />
              <h2 className="mt-3 text-lg font-bold text-[#0b2545]">{t("about.mission")}</h2>
              <p className="mt-2 text-sm text-slate-700">{t("about.missionText")}</p>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0b2545]">{t("about.values")}</h2>
            <div className="mt-5 space-y-4">
              {[
                { icon: LockKeyhole, title: t("about.v1"), body: pick(lang, "আপনার ফাইল ও ডেটা শুধু আপনার অর্ডারের জন্যই ব্যবহার করা হয়।", "Your files and data are used only for your order.") },
                { icon: HeartHandshake, title: t("about.v2"), body: pick(lang, "শিক্ষাগত সততা বজায় রেখে মৌলিক কাজ এবং শেখার সহায়ক ব্যাখ্যা প্রদান।", "Original work and learning-focused explanations with academic integrity.") },
                { icon: Clock3, title: t("about.v3"), body: pick(lang, "প্রতিশ্রুত ডেডলাইনের আগে কাজ পৌঁছে দেওয়া এবং স্বচ্ছ যোগাযোগ।", "Deliver before the promised deadline with transparent communication.") },
              ].map((v) => (
                <div key={v.title} className="card flex gap-4 p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><v.icon className="h-5 w-5" /></span>
                  <div><h3 className="font-bold text-[#0b2545]">{v.title}</h3><p className="mt-1 text-sm text-muted">{v.body}</p></div>
                </div>
              ))}
            </div>
            <Link href="/services" className="btn btn-navy mt-8">{t("nav.services")} <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactContent() {
  const { t, lang } = useI18n();
  const channels = [
    { icon: MessageCircle, label: t("contact.whatsapp"), value: CONTACT.whatsappDisplay, href: `https://wa.me/${CONTACT.whatsapp}`, color: "bg-emerald-50 text-emerald-700" },
    { icon: MessageSquare, label: t("contact.messenger"), value: "m.me/lekhalab", href: CONTACT.messenger, color: "bg-blue-50 text-blue-700" },
    { icon: Mail, label: t("contact.email"), value: CONTACT.email, href: `mailto:${CONTACT.email}`, color: "bg-amber-50 text-amber-700" },
    { icon: Phone, label: t("contact.phone"), value: CONTACT.phone, href: CONTACT.phoneHref, color: "bg-slate-100 text-[#0b2545]" },
  ];
  return (
    <>
      <section className="bg-gradient-to-br from-[#071a30] via-[#0b2545] to-[#124268] text-white">
        <div className="container-x py-14 md:py-20">
          <span className="eyebrow !text-emerald-400">{t("contact.eyebrow")}</span>
          <h1 className="mt-4 text-[clamp(2rem,5vw,3.2rem)] font-extrabold">{t("contact.title")}</h1>
          <p className="mt-5 max-w-2xl text-slate-300">{t("contact.desc")}</p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {channels.map((c) => (
            <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="card card-hover p-6">
              <span className={`grid h-12 w-12 place-items-center rounded-xl ${c.color}`}><c.icon className="h-6 w-6" /></span>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-500">{c.label}</p>
              <p className="mt-1 break-words font-bold text-[#0b2545]">{c.value}</p>
            </a>
          ))}
        </div>
        <div className="container-x mt-10 grid gap-6 lg:grid-cols-2">
          <div className="card p-6 sm:p-7">
            <Clock3 className="h-6 w-6 text-emerald-600" />
            <h2 className="mt-3 text-lg font-bold text-[#0b2545]">{t("contact.hours")}</h2>
            <p className="mt-2 text-sm text-muted">{t("contact.hoursVal")}</p>
            <p className="mt-1 text-sm text-muted">{CONTACT.address}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/order" className="btn btn-primary btn-sm">{t("nav.order")} <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/services#faq" className="btn btn-outline btn-sm">{t("contact.faqLink")}</Link>
            </div>
          </div>
          <div className="rounded-2xl bg-[#0b2545] p-6 text-white sm:p-7">
            <h2 className="text-lg font-bold">{pick(lang, "ফ্রি কনসাল্টেশন নিন", "Get a free consultation")}</h2>
            <p className="mt-2 text-sm text-slate-300">{pick(lang, "আপনার কাজের ধরন ও ডেডলাইন নিয়ে আলোচনা করুন — কোনো চার্জ নেই।", "Tell us about your task and deadline — no charge, no obligation.")}</p>
            <a href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hi LekhaLab, I want a free consultation.")}`} target="_blank" rel="noreferrer" className="btn btn-primary mt-6"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
          </div>
        </div>
        <div className="container-x mt-12">
          <h2 className="text-xl font-bold text-[#0b2545]">{t("faq.title")}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {FAQS.slice(0, 4).map((f, i) => (
              <div key={i} className="card p-5">
                <h3 className="font-semibold text-[#0b2545]">{pick(lang, f.q.bn, f.q.en)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pick(lang, f.a.bn, f.a.en)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}


export function LegalContent({ type }: { type: "terms" | "privacy" | "refund" }) {
  const { lang } = useI18n();
  const bn = {
    terms: {
      title: "শর্তাবলী",
      intro: "LekhaLab (লেখাল্যাব) ব্যবহার করে আপনি নিচের শর্তাবলীতে সম্মত হচ্ছেন। অনুগ্রহ করে অর্ডার দেওয়ার আগে পড়ুন।",
      sections: [
        ["সার্ভিসের প্রকৃতি", "আমরা শিক্ষামূলক সহায়তা, গবেষণার গাইডেন্স, সম্পাদনা ও ডেটা বিশ্লেষণ প্রদান করি। কোনো কাজ জমা দেওয়ার আগে শিক্ষার্থী নিজেই যাচাই ও বুঝে নেওয়ার দায়িত্ব পালন করবেন। আমরা একাডেমিক অন্যায় বা সরাসরি পরীক্ষার সহায়তা প্রদান করি না।"],
        ["অর্ডার ও পেমেন্ট", "অর্ডার জমা দেওয়ার পর অর্ডার আইডি তৈরি হয়। bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করে ট্রানজ্যাকশন আইডি জমা দিতে হবে। পেমেন্ট যাচাইয়ের পর কাজ শুরু হয়। মূল্য কাজের জটিলতা ও ডেডলাইন অনুযায়ী পরিবর্তিত হতে পারে।"],
        ["ডেলিভারি ও রিভিশন", "ডেডলাইন অনুযায়ী ফাইল ড্যাশবোর্ডে আপলোড করা হয়। ডেলিভারির ১৪ দিনের মধ্যে মাইনর রিভিশন বিনামূল্যে; নতুন বিশ্লেষণ বা বড় পরিবর্তন অতিরিক্ত চার্জযোগ্য।"],
        ["ব্যবহারকারীর দায়িত্ব", "সঠিক তথ্য, সম্পূর্ণ গাইডলাইন ও বৈধ ডেটা ফাইল প্রদান করুন। ভুল তথ্যের জন্য দেরি বা ভুল ফলাফলের দায় আমাদের নয়।"],
        ["গোপনীয়তা", "আপনার ফাইল ও তথ্য কোনো তৃতীয় পক্ষের কাছে বিক্রি বা শেয়ার করা হয় না। বিস্তারিত জানতে গোপনীয়তা নীতি দেখুন।"],
      ],
    },
    privacy: {
      title: "গোপনীয়তা নীতি",
      intro: "আপনার ব্যক্তিগত তথ্য ও একাডেমিক ডেটা আমাদের কাছে নিরাপদ। এই নীতিতে আমরা কী সংগ্রহ করি এবং কীভাবে ব্যবহার করি তা ব্যাখ্যা করছি।",
      sections: [
        ["আমরা কী সংগ্রহ করি", "নাম, ইমেইল, ফোন নম্বর, অর্ডারের বিবরণ এবং আপনি আপলোড করা ফাইল। পেমেন্টের ট্রানজ্যাকশন আইডিও যাচাইয়ের জন্য সংরক্ষিত হয়।"],
        ["কীভাবে ব্যবহার করি", "তথ্য কেবল অর্ডার সম্পাদন, যোগাযোগ, পেমেন্ট যাচাই ও সার্ভিস উন্নতির জন্য ব্যবহার করা হয়। আমরা স্প্যাম বা বিজ্ঞাপনের জন্য আপনার তথ্য ব্যবহার করি না।"],
        ["ফাইলের নিরাপত্তা", "আপলোড করা ফাইলের নাম যাচাই করা হয় এবং ডাউনলোড শুধু অর্ডারের মালিক ও অ্যাডমিনের জন্য সীমাবদ্ধ। গোপনীয়তার জন্য নমুনা ফাইলে নাম ও ডেটা ব্লার করা হয়।"],
        ["তৃতীয় পক্ষ", "আমরা আপনার তথ্য কোনো তৃতীয় পক্ষের কাছে বিক্রি বা শেয়ার করি না। অর্ডার সম্পাদনের প্রয়োজনে শুধু অভ্যন্তরীণ বিশেষজ্ঞরা ফাইল দেখতে পান।"],
        ["আপনার অধিকার", "আপনি যেকোনো সময় আমাদের সাথে যোগাযোগ করে আপনার তথ্য সংশোধন বা ডেলিভারির পর ফাইল মুছে ফেলার অনুরোধ করতে পারেন।"],
      ],
    },
    refund: {
      title: "রিফান্ড নীতি",
      intro: "স্বচ্ছতার জন্য আমাদের রিফান্ড নীতি নিচে দেওয়া হলো।",
      sections: [
        ["কাজ শুরু হওয়ার আগে", "অর্ডার কনফার্মেশনের ২৪ ঘণ্টার মধ্যে বা কাজ শুরু হওয়ার আগে বাতিল করলে ১০০% রিফান্ড দেওয়া হয়।"],
        ["কাজ শুরু হওয়ার পরে", "কাজের অগ্রগতির ভিত্তিতে আংশিক রিফান্ড বিবেচনা করা হয়। যে পরিমাণ কাজ সম্পন্ন হয়েছে তা কাটা হবে।"],
        ["আমাদের দোষে দেরি", "আমাদের কারণে ডেডলাইন অতিক্রম হলে আপনি সম্পূর্ণ রিফান্ড বা বিনামূল্যে এক্সটেনশন চাইতে পারেন।"],
        ["রিফান্ড পদ্ধতি", "hello@lekhalab.com এ ইমেইল বা WhatsApp করে অর্ডার আইডিসহ অনুরোধ করুন। যাচাইয়ের পর ৫–৭ কর্মদিবসের মধ্যে একই পেমেন্ট মাধ্যমে রিফান্ড করা হয়।"],
      ],
    },
  };
  const en = {
    terms: {
      title: "Terms & Conditions",
      intro: "By using LekhaLab you agree to the terms below. Please read them before placing an order.",
      sections: [
        ["Nature of service", "We provide academic support, research guidance, editing and data analysis. Students must review and understand the work before submission. We do not assist with academic misconduct or live exams."],
        ["Orders & payment", "An order ID is created when you submit an order. Pay via bKash, Nagad, Rocket or bank transfer and submit the transaction ID. Work begins after payment verification. Prices may vary with complexity and deadline."],
        ["Delivery & revisions", "Files are uploaded to your dashboard by the deadline. Minor revisions within 14 days of delivery are free; new analysis or major changes may cost extra."],
        ["Your responsibilities", "Provide accurate details, complete guidelines and valid data files. We are not responsible for delays or incorrect results caused by incorrect inputs."],
        ["Confidentiality", "Your files and information are never sold or shared. See our Privacy Policy for details."],
      ],
    },
    privacy: {
      title: "Privacy Policy",
      intro: "Your personal information and academic data are safe with us. This policy explains what we collect and how we use it.",
      sections: [
        ["What we collect", "Name, email, phone number, order details, uploaded files and payment transaction IDs for verification."],
        ["How we use it", "Information is used only to fulfil orders, communicate, verify payments and improve the service. We never use it for spam or advertising."],
        ["File security", "Uploaded filenames are validated and downloads are restricted to the order owner and admin. Sample files have names and data blurred for privacy."],
        ["Third parties", "We do not sell or share your information with third parties. Only internal specialists access files when needed to complete an order."],
        ["Your rights", "You may contact us at any time to correct your information or request deletion of files after delivery."],
      ],
    },
    refund: {
      title: "Refund Policy",
      intro: "Our refund policy is simple and transparent.",
      sections: [
        ["Before work starts", "Cancel within 24 hours of order confirmation or before work begins for a 100% refund."],
        ["After work starts", "Partial refunds are considered based on progress. The completed portion is deducted."],
        ["Delays on our side", "If we miss the deadline due to our fault, you can request a full refund or a free extension."],
        ["How to request", "Email hello@lekhalab.com or message us on WhatsApp with your order ID. Refunds are processed within 5–7 business days via the original payment method."],
      ],
    },
  };
  const data = (lang === "bn" ? bn : en)[type];
  return (
    <section className="section-pad">
      <div className="container-x max-w-4xl">
        <Link href="/" className="text-sm font-semibold text-emerald-700 hover:underline">← {pick(lang, "হোমে ফিরে যান", "Back to home")}</Link>
        <h1 className="mt-6 text-3xl font-extrabold text-[#0b2545] sm:text-4xl">{data.title}</h1>
        <p className="mt-2 text-xs text-slate-500">{pick(lang, "সর্বশেষ আপডেট", "Last updated")}: 01 Jan 2026</p>
        <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-lg">{data.intro}</p>
        <div className="mt-8 space-y-5">
          {data.sections.map(([heading, body]) => (
            <div key={heading} className="card p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#0b2545]"><CheckCircle2 className="h-5 w-5 text-emerald-600" />{heading}</h2>
              <p className="mt-3 leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-2xl bg-emerald-50 p-6 text-sm text-slate-700">
          {pick(lang, "প্রশ্ন থাকলে", "Questions?")} <a href={`mailto:${CONTACT.email}`} className="font-bold text-emerald-700 hover:underline">{CONTACT.email}</a>
        </div>
      </div>
    </section>
  );
}
