"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "bn" | "en";

const bn: Record<string, string> = {
  "nav.home": "হোম", "nav.services": "সার্ভিস", "nav.pricing": "মূল্য", "nav.portfolio": "নমুনা", "nav.about": "আমাদের সম্পর্কে", "nav.contact": "যোগাযোগ", "nav.dashboard": "ড্যাশবোর্ড", "nav.admin": "অ্যাডমিন", "nav.login": "লগইন", "nav.logout": "লগআউট", "nav.order": "অর্ডার করুন",
  "common.freeConsult": "ফ্রি কনসাল্টেশন", "common.learnMore": "বিস্তারিত জানুন", "common.viewAll": "সব দেখুন", "common.start": "শুরু করুন", "common.close": "বন্ধ", "common.submit": "জমা দিন", "common.loading": "লোড হচ্ছে...", "common.allRights": "সম্পূর্ণ অধিকার সংরক্ষিত", "common.backHome": "হোমে ফিরে যান", "common.required": "আবশ্যক", "common.save": "সংরক্ষণ", "common.cancel": "বাতিল", "common.status": "স্ট্যাটাস", "common.date": "তারিখ", "common.details": "বিস্তারিত", "common.none": "কিছু নেই", "common.download": "ডাউনলোড", "common.optional": "ঐচ্ছিক", "common.send": "পাঠান", "common.yes": "হ্যাঁ", "common.no": "না", "common.search": "খুঁজুন", "common.actions": "অ্যাকশন", "common.updated": "আপডেট হয়েছে", "common.total": "মোট", "common.copy": "কপি", "common.copied": "কপি হয়েছে", "common.view": "দেখুন",
  "hero.badge": "শিক্ষার্থী ও গবেষকদের জন্য বিশ্বস্ত একাডেমিক সহায়তা",
  "hero.title1": "অ্যাসাইনমেন্ট ও ডেটা অ্যানালাইসিসে", "hero.title2": "বিশ্বস্ত সহায়তা",
  "hero.desc": "সময়মতো, নিখুঁত এবং গোপনীয় — অ্যাসাইনমেন্ট রাইটিং, SPSS ও SmartPLS অ্যানালাইসিসে পাশাপাশি আপনার পাশে। বাংলাদেশের শিক্ষার্থীদের জন্য তৈরি।",
  "hero.point1": "১০০% মৌলিক কাজ", "hero.point2": "সময়মতো ডেলিভারি", "hero.point3": "সম্পূর্ণ গোপনীয়তা",
  "hero.trusted": "শিক্ষার্থীদের আস্থা", "hero.projects": "সম্পন্ন প্রকল্প", "hero.onTime": "সময়ানুবর্তিতা", "hero.support": "২৪/৭ সহায়তা",
  "services.eyebrow": "আমাদের সার্ভিস", "services.title": "আপনার একাডেমিক চাহিদার জন্য এক জায়গায় সমাধান", "services.desc": "রিপোর্ট থেকে শুরু করে advanced statistical modeling — সবকিছু বিশেষজ্ঞদের দ্বারা।",
  "services.assignment": "অ্যাসাইনমেন্ট রাইটিং", "services.assignmentDesc": "রিপোর্ট, এসে, থিসিস চ্যাপ্টার, লিটারেচার রিভিউ ও নিখুঁত রেফারেন্সিং।",
  "services.spss": "SPSS অ্যানালাইসিস", "services.spssDesc": "ডেসক্রিপ্টিভ, রিলায়েবিলিটি, t-test, ANOVA, correlation, regression ও chi-square।",
  "services.pls": "SmartPLS অ্যানালাইসিস", "services.plsDesc": "PLS-SEM, মডেল অ্যাসেসমেন্ট, bootstrapping, mediation ও moderation analysis।",
  "services.ch4": "রেজাল্ট ইন্টারপ্রেটেশন ও Chapter 4", "services.ch4Desc": "আপনার ডেটার ফলাফল একাডেমিক ভাষায় ব্যাখ্যা করে Chapter 4 রিপোর্ট তৈরি।",
  "how.eyebrow": "কীভাবে কাজ করে", "how.title": "মাত্র ৪ ধাপে আপনার কাজ শুরু করুন",
  "how.s1": "অর্ডার দিন", "how.s1d": "ফর্ম পূরণ করুন এবং প্রয়োজনীয় ফাইল আপলোড করুন।",
  "how.s2": "কনফার্মেশন পান", "how.s2d": "অর্ডার আইডি ও পরবর্তী ধাপের নির্দেশনা ইমেইলে পান।",
  "how.s3": "বিশেষজ্ঞ কাজ করেন", "how.s3d": "আমাদের বিষয়-বিশেষজ্ঞ আপনার কাজ সম্পূর্ণ করেন।",
  "how.s4": "ডেলিভারি ও রিভিশন", "how.s4d": "ফাইল ডাউনলোড করুন এবং প্রয়োজনে ফ্রি মাইনর রিভিশন চান।",
  "why.eyebrow": "কেন আমাদের বেছে নেবেন", "why.title": "মান, সময় ও আস্থা — একসাথে",
  "why.p1": "মৌলিকতা ও গোপনীয়তা", "why.p1d": "প্রতিটি কাজ মূল উৎস থেকে তৈরি এবং Turnitin-সহ যেকোনো চেকের জন্য প্রস্তুত। আপনার তথ্য কখনো শেয়ার করা হয় না।",
  "why.p2": "সময়ের গ্যারান্টি", "why.p2d": "ডেডলাইনের আগে কাজ ডেলিভারি। জরুরি অর্ডারের জন্য express অপশনও আছে।",
  "why.p3": "বিষয়-বিশেষজ্ঞ দল", "why.p3d": "বিজনেস, ইকোনমিক্স, সোশ্যাল সায়েন্স ও গবেষণার অভিজ্ঞরা কাজ করেন।",
  "why.p4": "ফ্রি মাইনর রিভিশন", "why.p4d": "ডেলিভারির পর ১৪ দিনের মধ্যে ছোটখাটো পরিবর্তন বিনামূল্যে।",
  "why.p5": "স্বচ্ছ মূল্য ও রিফান্ড", "why.p5d": "কোনো লুকোনো ফি নেই। কাজ শুরু হওয়ার আগে বাতিল করলে রিফান্ড পাবেন।",
  "why.p6": "সরাসরি যোগাযোগ", "why.p6d": "অর্ডার ট্র্যাক করুন, মেসেজ পাঠান ও ফাইল শেয়ার করুন ড্যাশবোর্ডে।",
  "reviews.eyebrow": "ক্লায়েন্ট রিভিউ", "reviews.title": "সত্যিকারের অর্ডার থেকে আসা মতামত",
  "reviews.empty": "এখনো কোনো যাচাইকৃত রিভিউ নেই। ডেলিভারির পর ক্লায়েন্টরা এখানে রিভিউ দিতে পারেন।",
  "reviews.verified": "যাচাইকৃত অর্ডার", "reviews.leave": "রিভিউ দিন",
  "faq.eyebrow": "প্রশ্নোত্তর", "faq.title": "সাধারণ প্রশ্নের উত্তর",
  "cta.title": "আপনার একাডেমিক কাজ নিয়ে চাপে আছেন?", "cta.desc": "আজই অর্ডার করুন বা বিনামূল্যে পরামর্শ নিন। আমরা ২৪ ঘণ্টার মধ্যে উত্তর দিই।",
  "footer.tagline": "বাংলাদেশের শিক্ষার্থী ও গবেষকদের জন্য নির্ভরযোগ্য একাডেমিক সহায়তা।",
  "footer.quick": "দ্রুত লিংক", "footer.contact": "যোগাযোগ", "footer.legal": "আইনি", "footer.terms": "শর্তাবলী", "footer.privacy": "গোপনীয়তা নীতি", "footer.refund": "রিফান্ড নীতি",
  "pricing.eyebrow": "মূল্য তালিকা", "pricing.title": "স্বচ্ছ মূল্য, আপনার বাজেটে উপযোগী", "pricing.desc": "নিচের প্যাকেজগুলো শুরুর জন্য গাইডলাইন। চূড়ান্ত মূল্য কাজের জটিলতা ও সময়ের ওপর নির্ভর করে।", "pricing.custom": "কাস্টম কোটেশন চাই?", "pricing.customDesc": "থিসিস, বড় ডেটাসেট বা জরুরি কাজের জন্য আমাদের সাথে কথা বলুন।", "pricing.customBtn": "কোটেশন চান", "pricing.popular": "সবচেয়ে জনপ্রিয়", "pricing.order": "এই প্যাকেজে অর্ডার করুন", "pricing.starting": "শুরু",
  "portfolio.eyebrow": "নমুনা কাজ", "portfolio.title": "আমাদের কাজের গুণমান নিজে দেখুন", "portfolio.desc": "ক্লায়েন্টের গোপনীয়তা রক্ষার্থে নিচের নমুনাগুলোর নাম ও ডেটা ব্লার/বদলানো হয়েছে।", "portfolio.sample": "নমুনা", "portfolio.blurred": "গোপনীয়তার জন্য ব্লার করা", "portfolio.note": "নমুনা ডকুমেন্ট কেবল ফরম্যাট ও গুণমান দেখানোর জন্য। সম্পূর্ণ ফাইল অর্ডারের পর দেওয়া হয়।",
  "about.eyebrow": "আমাদের সম্পর্কে", "about.title": "জ্ঞানকে সহজলভ্য করার এক ছোট প্রচেষ্টা", "about.p1": "LekhaLab (লেখাল্যাব) একটি একাডেমিক সাপোর্ট সার্ভিস, যা শিক্ষার্থী ও তরুণ গবেষকদের অ্যাসাইনমেন্ট লেখা এবং পরিসংখ্যানগত বিশ্লেষণে সহায়তা করে। আমরা বিশ্বাস করি প্রতিটি শিক্ষার্থীর সঠিক গাইডেন্স পাওয়ার অধিকার আছে।", "about.p2": "আমাদের দলে আছেন বিভিন্ন বিষয়ের স্নাতকোত্তর ও পিএইচডি গবেষক, যারা SPSS, SmartPLS, AMOS, Stata ও R-এ কাজ করেছেন। আমরা কেবল ফাইল তৈরি করি না — ফলাফল বুঝতেও সাহায্য করি।", "about.mission": "আমাদের লক্ষ্য", "about.missionText": "জটিল একাডেমিক কাজকে সহজ, স্বচ্ছ ও অ্যাক্সেসিবল করা।", "about.values": "আমাদের মূল্যবোধ", "about.v1": "গোপনীয়তা প্রথমে", "about.v2": "শিক্ষাগত সততা", "about.v3": "সময়ের মর্যাদা",
  "contact.eyebrow": "যোগাযোগ", "contact.title": "আমরা সাহায্য করতে প্রস্তুত", "contact.desc": "যেকোনো প্রশ্ন বা ফ্রি কনসাল্টেশনের জন্য আমাদের সাথে যোগাযোগ করুন। সাধারণত ১–২ ঘণ্টার মধ্যে উত্তর দিই।", "contact.whatsapp": "WhatsApp", "contact.messenger": "Messenger", "contact.email": "ইমেইল", "contact.phone": "ফোন", "contact.hours": "সহায়তার সময়", "contact.hoursVal": "শনি–শুক্র, সকাল ৯টা – রাত ৯টা", "contact.faqLink": "প্রশ্নোত্তর দেখুন",
  "order.eyebrow": "নতুন অর্ডার", "order.title": "আপনার কাজের বিবরণ দিন", "order.desc": "যত বিশদ তথ্য দিবেন, তত ভালো ফলাফল পাবেন। * চিহ্নিত ঘরগুলো আবশ্যক।", "order.name": "পুরো নাম", "order.email": "ইমেইল ঠিকানা", "order.phone": "ফোন / WhatsApp নম্বর", "order.service": "সার্ভিসের ধরন", "order.topic": "বিষয় / টপিক", "order.deadline": "ডেডলাইন", "order.quantity": "পেজ / শব্দ সংখ্যা", "order.instructions": "বিস্তারিত নির্দেশনা", "order.files": "ফাইল আপলোড", "order.filesHint": "ডেটা ফাইল (.sav, .xlsx, .csv), প্রশ্নপত্র বা গাইডলাইন — সর্বোচ্চ ১০MB প্রতি ফাইল", "order.drop": "ফাইল এখানে টেনে আনুন অথবা ক্লিক করুন", "order.agree": "আমি শর্তাবলী ও গোপনীয়তা নীতিতে সম্মত", "order.submit": "অর্ডার জমা দিন", "order.success": "অর্ডার সফলভাবে জমা হয়েছে!", "order.successDesc": "আপনার অর্ডার আইডি নিচে দেওয়া হলো। ড্যাশবোর্ডে স্ট্যাটাস ট্র্যাক করুন এবং আমরা ইমেইলে বিস্তারিত পাঠাব।", "order.track": "ড্যাশবোর্ডে যান", "order.another": "আরেকটি অর্ডার", "order.selectService": "সার্ভিস বেছে নিন", "order.fileTooLarge": "ফাইল ১০MB-এর বড় হতে পারবে না", "order.fileType": "অনুমোদিত ফাইল: sav, xlsx, xls, csv, pdf, doc, docx, txt, zip, jpg, png",
  "auth.login": "লগইন", "auth.signup": "সাইন আপ", "auth.noAccount": "অ্যাকাউন্ট নেই?", "auth.haveAccount": "অ্যাকাউন্ট আছে?", "auth.create": "নতুন অ্যাকাউন্ট তৈরি করুন", "auth.welcome": "আবার স্বাগতম", "auth.name": "পুরো নাম", "auth.email": "ইমেইল", "auth.password": "পাসওয়ার্ড", "auth.loginBtn": "লগইন করুন", "auth.signupBtn": "অ্যাকাউন্ট তৈরি করুন", "auth.incorrect": "ইমেইল বা পাসওয়ার্ড ভুল", "auth.exists": "এই ইমেইল দিয়ে অ্যাকাউন্ট আছে", "auth.shortPass": "পাসওয়ার্ড কমপক্ষে ৬ অক্ষর", "auth.minName": "নাম কমপক্ষে ২ অক্ষর",
  "dash.title": "আমার ড্যাশবোর্ড", "dash.welcome": "স্বাগতম", "dash.newOrder": "নতুন অর্ডার", "dash.orders": "আমার অর্ডার", "dash.noOrders": "এখনো কোনো অর্ডার নেই।", "dash.orderId": "অর্ডার আইডি", "dash.service": "সার্ভিস", "dash.topic": "টপিক", "dash.deadline": "ডেডলাইন", "dash.payment": "পেমেন্ট", "dash.timeline": "অর্ডারের অবস্থা", "dash.files": "ফাইল", "dash.myFiles": "আমার আপলোড করা ফাইল", "dash.deliverables": "ডেলিভারি ফাইল", "dash.noFiles": "কোনো ফাইল নেই", "dash.messages": "মেসেজ", "dash.noMessages": "এখনো কোনো মেসেজ নেই।", "dash.writeMsg": "আপনার বার্তা লিখুন...", "dash.revision": "রিভিশন চান", "dash.revisionNote": "কী পরিবর্তন চান তা লিখুন", "dash.revisions": "রিভিশন রিকোয়েস্ট", "dash.payNow": "পেমেন্ট জমা দিন", "dash.payMethod": "পেমেন্ট মাধ্যম", "dash.trxId": "ট্রানজ্যাকশন আইডি", "dash.amount": "টাকার অঙ্ক", "dash.payNote": "নোট (ঐচ্ছিক)", "dash.payHistory": "পেমেন্ট ইতিহাস", "dash.review": "রিভিউ দিন", "dash.reviewBody": "আমাদের সার্ভিস সম্পর্কে আপনার অভিজ্ঞতা লিখুন", "dash.rating": "রেটিং", "dash.reviewThanks": "রিভিউয়ের জন্য ধন্যবাদ!", "dash.selectOrder": "বিস্তারিত দেখতে একটি অর্ডার বেছে নিন।", "dash.status.pending": "পেন্ডিং", "dash.status.in_progress": "কাজ চলছে", "dash.status.delivered": "ডেলিভারড", "dash.status.completed": "সম্পন্ন", "dash.pay.unpaid": "অপরিশোধিত", "dash.pay.pending": "যাচাইকৃত হচ্ছে", "dash.pay.paid": "পরিশোধিত",
  "admin.title": "অ্যাডমিন প্যানেল", "admin.overview": "ওভারভিউ", "admin.allOrders": "সব অর্ডার", "admin.pricing": "মূল্য নির্ধারণ", "admin.payments": "পেমেন্ট", "admin.totalOrders": "মোট অর্ডার", "admin.pendingOrders": "পেন্ডিং অর্ডার", "admin.revenue": "মোট টাকা", "admin.users": "ব্যবহারকারী", "admin.client": "ক্লায়েন্ট", "admin.updateStatus": "স্ট্যাটাস আপডেট", "admin.uploadDeliverable": "ডেলিভারি ফাইল আপলোড", "admin.markPaid": "পেমেন্ট কনফার্ম করুন", "admin.noOrders": "কোনো অর্ডার নেই", "admin.savePrice": "মূল্য সংরক্ষণ", "admin.pricingSaved": "মূল্য আপডেট হয়েছে", "admin.feeNote": "প্রাইস আপডেট করুন (BDT)। বর্ণনাও সম্পাদনা করা যাবে।", "admin.reply": "উত্তর পাঠান", "admin.recent": "সাম্প্রতিক অর্ডার", "admin.accessDenied": "এই পেজে প্রবেশের অনুমতি নেই।",
  "legal.terms": "শর্তাবলী", "legal.privacy": "গোপনীয়তা নীতি", "legal.refund": "রিফান্ড নীতি", "legal.updated": "সর্বশেষ আপডেট",
  "msg.submitted": "সফলভাবে জমা হয়েছে", "msg.error": "কিছু ভুল হয়েছে। আবার চেষ্টা করুন।", "msg.required": "সমস্ত আবশ্যক ঘর পূরণ করুন",
};

const en: Record<string, string> = {
  "nav.home": "Home", "nav.services": "Services", "nav.pricing": "Pricing", "nav.portfolio": "Samples", "nav.about": "About", "nav.contact": "Contact", "nav.dashboard": "Dashboard", "nav.admin": "Admin", "nav.login": "Login", "nav.logout": "Logout", "nav.order": "Order Now",
  "common.freeConsult": "Free Consultation", "common.learnMore": "Learn more", "common.viewAll": "View all", "common.start": "Get started", "common.close": "Close", "common.submit": "Submit", "common.loading": "Loading...", "common.allRights": "All rights reserved", "common.backHome": "Back to home", "common.required": "Required", "common.save": "Save", "common.cancel": "Cancel", "common.status": "Status", "common.date": "Date", "common.details": "Details", "common.none": "None", "common.download": "Download", "common.optional": "optional", "common.send": "Send", "common.yes": "Yes", "common.no": "No", "common.search": "Search", "common.actions": "Actions", "common.updated": "Updated", "common.total": "Total", "common.copy": "Copy", "common.copied": "Copied", "common.view": "View",
  "hero.badge": "Trusted academic support for students & researchers",
  "hero.title1": "Trusted support for assignments &", "hero.title2": "data analysis",
  "hero.desc": "On-time, accurate and confidential help with assignment writing, SPSS and SmartPLS analysis — built for students in Bangladesh.",
  "hero.point1": "100% original work", "hero.point2": "On-time delivery", "hero.point3": "Full confidentiality",
  "hero.trusted": "Students trusted", "hero.projects": "Projects completed", "hero.onTime": "On-time rate", "hero.support": "24/7 support",
  "services.eyebrow": "Our services", "services.title": "One place for every academic need", "services.desc": "From reports to advanced statistical modelling — handled by specialists.",
  "services.assignment": "Assignment Writing", "services.assignmentDesc": "Reports, essays, thesis chapters, literature reviews and flawless referencing.",
  "services.spss": "SPSS Analysis", "services.spssDesc": "Descriptives, reliability, t-test, ANOVA, correlation, regression and chi-square.",
  "services.pls": "SmartPLS Analysis", "services.plsDesc": "PLS-SEM, model assessment, bootstrapping, mediation and moderation analysis.",
  "services.ch4": "Result Interpretation & Chapter 4", "services.ch4Desc": "Your results explained in academic language and written up as a Chapter 4 report.",
  "how.eyebrow": "How it works", "how.title": "Get started in just 4 simple steps",
  "how.s1": "Place an order", "how.s1d": "Fill in the form and upload the required files.",
  "how.s2": "Get confirmation", "how.s2d": "Receive your order ID and next steps by email.",
  "how.s3": "Experts get to work", "how.s3d": "Our subject specialists complete your task.",
  "how.s4": "Delivery & revision", "how.s4d": "Download your files and request free minor revisions if needed.",
  "why.eyebrow": "Why choose us", "why.title": "Quality, time and trust — all together",
  "why.p1": "Originality & privacy", "why.p1d": "Every task is written from scratch and ready for any similarity check. Your data is never shared.",
  "why.p2": "Deadline guarantee", "why.p2d": "Work delivered before your deadline, with an express option for urgent tasks.",
  "why.p3": "Subject-matter experts", "why.p3d": "Postgraduates and researchers in business, economics, social science and research methods.",
  "why.p4": "Free minor revisions", "why.p4d": "Small changes are free within 14 days of delivery.",
  "why.p5": "Transparent pricing & refunds", "why.p5d": "No hidden fees. Cancel before work starts and get a refund.",
  "why.p6": "Direct communication", "why.p6d": "Track orders, message your expert and share files in your dashboard.",
  "reviews.eyebrow": "Client reviews", "reviews.title": "Feedback from real, verified orders",
  "reviews.empty": "No verified reviews yet. Clients can leave a review after their order is delivered.",
  "reviews.verified": "Verified order", "reviews.leave": "Leave a review",
  "faq.eyebrow": "FAQ", "faq.title": "Answers to common questions",
  "cta.title": "Stuck on your academic work?", "cta.desc": "Order today or get a free consultation. We reply within 24 hours.",
  "footer.tagline": "Reliable academic support for students and researchers in Bangladesh.",
  "footer.quick": "Quick links", "footer.contact": "Contact", "footer.legal": "Legal", "footer.terms": "Terms", "footer.privacy": "Privacy Policy", "footer.refund": "Refund Policy",
  "pricing.eyebrow": "Pricing", "pricing.title": "Transparent pricing that fits your budget", "pricing.desc": "These packages are a starting guide. Final price depends on complexity and turnaround time.", "pricing.custom": "Need a custom quote?", "pricing.customDesc": "Talk to us about theses, large datasets or urgent work.", "pricing.customBtn": "Request a quote", "pricing.popular": "Most popular", "pricing.order": "Order this package", "pricing.starting": "From",
  "portfolio.eyebrow": "Sample work", "portfolio.title": "See the quality of our work", "portfolio.desc": "Names and data in the samples below are blurred or changed to protect client privacy.", "portfolio.sample": "Sample", "portfolio.blurred": "Blurred for privacy", "portfolio.note": "Sample documents showcase formatting and quality only. Complete files are shared after placing an order.",
  "about.eyebrow": "About us", "about.title": "A small effort to make knowledge accessible", "about.p1": "LekhaLab is an academic support service helping students and early-career researchers with assignment writing and statistical analysis. We believe every student deserves the right guidance.", "about.p2": "Our team includes postgraduates and researchers across business, economics and social sciences with hands-on experience in SPSS, SmartPLS, AMOS, Stata and R. We do more than produce files — we help you understand the results.", "about.mission": "Our mission", "about.missionText": "To make complex academic work simpler, transparent and accessible.", "about.values": "Our values", "about.v1": "Privacy first", "about.v2": "Academic integrity", "about.v3": "Respect for time",
  "contact.eyebrow": "Contact", "contact.title": "We're here to help", "contact.desc": "Reach out for any question or a free consultation. We usually reply within 1–2 hours.", "contact.whatsapp": "WhatsApp", "contact.messenger": "Messenger", "contact.email": "Email", "contact.phone": "Phone", "contact.hours": "Support hours", "contact.hoursVal": "Sat–Fri, 9am – 9pm", "contact.faqLink": "See FAQs",
  "order.eyebrow": "New order", "order.title": "Tell us about your task", "order.desc": "The more detail you share, the better the result. Fields marked * are required.", "order.name": "Full name", "order.email": "Email address", "order.phone": "Phone / WhatsApp", "order.service": "Service type", "order.topic": "Subject / topic", "order.deadline": "Deadline", "order.quantity": "Pages / word count", "order.instructions": "Detailed instructions", "order.files": "Upload files", "order.filesHint": "Data files (.sav, .xlsx, .csv), question papers or guidelines — max 10MB per file", "order.drop": "Drag files here or click to browse", "order.agree": "I agree to the Terms and Privacy Policy", "order.submit": "Submit order", "order.success": "Your order was submitted successfully!", "order.successDesc": "Your order ID is below. Track it in your dashboard and we'll email you the details.", "order.track": "Go to dashboard", "order.another": "Place another order", "order.selectService": "Select a service", "order.fileTooLarge": "File cannot be larger than 10MB", "order.fileType": "Allowed files: sav, xlsx, xls, csv, pdf, doc, docx, txt, zip, jpg, png",
  "auth.login": "Login", "auth.signup": "Sign up", "auth.noAccount": "No account?", "auth.haveAccount": "Already have an account?", "auth.create": "Create a new account", "auth.welcome": "Welcome back", "auth.name": "Full name", "auth.email": "Email", "auth.password": "Password", "auth.loginBtn": "Log in", "auth.signupBtn": "Create account", "auth.incorrect": "Incorrect email or password", "auth.exists": "An account already exists with this email", "auth.shortPass": "Password must be at least 6 characters", "auth.minName": "Name must be at least 2 characters",
  "dash.title": "My dashboard", "dash.welcome": "Welcome", "dash.newOrder": "New order", "dash.orders": "My orders", "dash.noOrders": "You have no orders yet.", "dash.orderId": "Order ID", "dash.service": "Service", "dash.topic": "Topic", "dash.deadline": "Deadline", "dash.payment": "Payment", "dash.timeline": "Order progress", "dash.files": "Files", "dash.myFiles": "My uploaded files", "dash.deliverables": "Delivery files", "dash.noFiles": "No files yet", "dash.messages": "Messages", "dash.noMessages": "No messages yet.", "dash.writeMsg": "Write your message...", "dash.revision": "Request revision", "dash.revisionNote": "Describe what you'd like changed", "dash.revisions": "Revision requests", "dash.payNow": "Submit payment", "dash.payMethod": "Payment method", "dash.trxId": "Transaction ID", "dash.amount": "Amount (BDT)", "dash.payNote": "Note (optional)", "dash.payHistory": "Payment history", "dash.review": "Leave a review", "dash.reviewBody": "Tell us about your experience with our service", "dash.rating": "Rating", "dash.reviewThanks": "Thanks for your review!", "dash.selectOrder": "Select an order to see its details.", "dash.status.pending": "Pending", "dash.status.in_progress": "In progress", "dash.status.delivered": "Delivered", "dash.status.completed": "Completed", "dash.pay.unpaid": "Unpaid", "dash.pay.pending": "Verifying", "dash.pay.paid": "Paid",
  "admin.title": "Admin panel", "admin.overview": "Overview", "admin.allOrders": "All orders", "admin.pricing": "Pricing", "admin.payments": "Payments", "admin.totalOrders": "Total orders", "admin.pendingOrders": "Pending orders", "admin.revenue": "Total revenue", "admin.users": "Users", "admin.client": "Client", "admin.updateStatus": "Update status", "admin.uploadDeliverable": "Upload deliverable", "admin.markPaid": "Confirm payment", "admin.noOrders": "No orders found", "admin.savePrice": "Save prices", "admin.pricingSaved": "Pricing updated", "admin.feeNote": "Update prices (BDT). Descriptions can also be edited.", "admin.reply": "Send reply", "admin.recent": "Recent orders", "admin.accessDenied": "You don't have access to this page.",
  "legal.terms": "Terms & Conditions", "legal.privacy": "Privacy Policy", "legal.refund": "Refund Policy", "legal.updated": "Last updated",
  "msg.submitted": "Submitted successfully", "msg.error": "Something went wrong. Please try again.", "msg.required": "Please fill in all required fields",
};

type I18nContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("bn");

  useEffect(() => {
    const saved = window.localStorage.getItem("lekhlab-lang");
    if (saved === "en" || saved === "bn") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("lekhlab-lang", lang);
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const t = useCallback((key: string) => (lang === "bn" ? bn[key] ?? en[key] ?? key : en[key] ?? bn[key] ?? key), [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}

export function pick(lang: Lang, bnValue: string, enValue: string) {
  return lang === "bn" ? bnValue : enValue;
}
