export const ADMIN_DEMO = { email: "admin@lekhalab.com", password: "Admin@12345" };

export const BRAND = { name: "LekhaLab", bn: "লেখাল্যাব", tagline: "Academic & Research Support" };

export const CONTACT = {
  whatsapp: "8801725547713",
  whatsappDisplay: "+880 1725547713",
  messenger:"https://m.me/61597725833707" ,
  email: "lekhalab420@gmail.com",
  phone: "+880 1725547713",
  phoneHref: "tel:+8801725547713",
  address: "Dhaka, Bangladesh",
  facebook: "https://www.facebook.com/61597725833707/",
};

export type ServiceItem = {
  slug: string;
  icon: "file" | "chart" | "network" | "book";
  title: { bn: string; en: string };
  short: { bn: string; en: string };
  details: { bn: string[]; en: string[] };
  deliverables: { bn: string[]; en: string[] };
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "assignment-writing",
    icon: "file",
    title: { bn: "অ্যাসাইনমেন্ট রাইটিং", en: "Assignment Writing" },
    short: {
      bn: "রিপোর্ট, এসে, থিসিস চ্যাপ্টার, লিটারেচার রিভিউ ও নিখুঁত রেফারেন্সিং।",
      en: "Reports, essays, thesis chapters, literature reviews and flawless referencing.",
    },
    details: {
      bn: [
        "কোর্সওয়ার্ক অ্যাসাইনমেন্ট, ইন্ডিভিজুয়াল ও গ্রুপ রিপোর্ট",
        "থিসিস/ডিসার্টেশনের Chapter 1–3 এবং literature review",
        "APA, APA 7, MLA, Harvard, Chicago ও IEEE রেফারেন্সিং",
        "Turnitin-সহ যেকোনো সিমিলারিটি চেকের জন্য মৌলিক লেখা",
      ],
      en: [
        "Coursework assignments, individual and group reports",
        "Thesis/dissertation Chapters 1–3 and literature reviews",
        "APA 7, MLA, Harvard, Chicago and IEEE referencing",
        "Original writing, ready for Turnitin or any similarity check",
      ],
    },
    deliverables: {
      bn: ["সম্পাদনাযোগ্য Word/PDF ফাইল", "রেফারেন্স লিস্ট ও ইন-টেক্স সাইটেশন", "ফরম্যাটেড টেবিল/ফিগার"],
      en: ["Editable Word/PDF file", "Reference list and in-text citations", "Formatted tables/figures"],
    },
  },
  {
    slug: "spss-analysis",
    icon: "chart",
    title: { bn: "SPSS অ্যানালাইসিস", en: "SPSS Analysis" },
    short: {
      bn: "ডেসক্রিপ্টিভ, রিলায়েবিলিটি, t-test, ANOVA, correlation, regression ও chi-square।",
      en: "Descriptives, reliability, t-test, ANOVA, correlation, regression and chi-square.",
    },
    details: {
      bn: [
        "Data cleaning, coding, missing value handling ও recoding",
        "Descriptive statistics (mean, SD, frequency, percentage)",
        "Reliability analysis (Cronbach's Alpha) ও normality test",
        "Independent/sample t-test, one-way ANOVA, Pearson/Spearman correlation",
        "Linear, multiple & logistic regression; chi-square test of independence",
      ],
      en: [
        "Data cleaning, coding, missing-value handling and recoding",
        "Descriptive statistics (mean, SD, frequency, percentage)",
        "Reliability analysis (Cronbach's Alpha) and normality tests",
        "Independent/sample t-test, one-way ANOVA, Pearson/Spearman correlation",
        "Linear, multiple and logistic regression; chi-square test of independence",
      ],
    },
    deliverables: {
      bn: ["Output viewer (.spv) ও স্ক্রিনশট", "সংক্ষিপ্ত ফলাফল টেবিল", "পদ্ধতি ও ব্যাখ্যা"],
      en: ["Output viewer (.spv) and screenshots", "Summary results tables", "Method and interpretation notes"],
    },
  },
  {
    slug: "smartpls-analysis",
    icon: "network",
    title: { bn: "SmartPLS অ্যানালাইসিস", en: "SmartPLS Analysis" },
    short: {
      bn: "PLS-SEM, মডেল অ্যাসেসমেন্ট, bootstrapping, mediation ও moderation analysis।",
      en: "PLS-SEM, model assessment, bootstrapping, mediation and moderation analysis.",
    },
    details: {
      bn: [
        "Measurement model: outer loadings, Cronbach's Alpha, CR, AVE, HTMT, discriminant validity",
        "Structural model: path coefficients, R², adjusted R², f², Q², VIF",
        "Bootstrapping (5,000 resamples) ও confidence interval",
        "Mediation, moderation, multigroup analysis and measurement invariance",
      ],
      en: [
        "Measurement model: outer loadings, Cronbach's Alpha, CR, AVE, HTMT, discriminant validity",
        "Structural model: path coefficients, R², adjusted R², f², Q², VIF",
        "Bootstrapping (5,000 resamples) and confidence intervals",
        "Mediation, moderation, multigroup analysis and measurement invariance",
      ],
    },
    deliverables: {
      bn: ["SmartPLS প্রজেক্ট ফাইল (.splsm)", "মডেল ডায়াগ্রাম ও আউটপুট", "হাইপোথেসিস টেস্টিং টেবিল"],
      en: ["SmartPLS project file (.splsm)", "Model diagrams and outputs", "Hypothesis testing table"],
    },
  },
  {
    slug: "chapter-4",
    icon: "book",
    title: { bn: "রেজাল্ট ইন্টারপ্রেটেশন ও Chapter 4", en: "Result Interpretation & Chapter 4" },
    short: {
      bn: "আপনার ডেটার ফলাফল একাডেমিক ভাষায় ব্যাখ্যা করে Chapter 4 রিপোর্ট তৈরি।",
      en: "Your results explained in academic language as a complete Chapter 4 report.",
    },
    details: {
      bn: [
        "SPSS/SmartPLS আউটপুটের একাডেমিক ব্যাখ্যা",
        "APA স্টাইলে টেবিল, ফিগার ও হাইপোথেসিস রিজাল্ট",
        "Discussion ও conclusion-এর জন্য ইংরেজি/বাংলা খসড়া",
        "Chapter 5 (সুপারিশ ও ভবিষ্যৎ গবেষণা) সহায়তা",
      ],
      en: [
        "Academic interpretation of SPSS/SmartPLS output",
        "APA-style tables, figures and hypothesis results",
        "Draft discussion and conclusion in English or Bangla",
        "Support with Chapter 5 (recommendations & future research)",
      ],
    },
    deliverables: {
      bn: ["Chapter 4 Word/PDF রিপোর্ট", "APA ফরম্যাটেড টেবিল", "হাইপোথেসিস সারাংশ"],
      en: ["Chapter 4 Word/PDF report", "APA-formatted tables", "Hypothesis summary"],
    },
  },
];

export const SERVICE_OPTIONS = [
  { value: "assignment-writing", bn: "অ্যাসাইনমেন্ট রাইটিং", en: "Assignment Writing" },
  { value: "spss-analysis", bn: "SPSS অ্যানালাইসিস", en: "SPSS Analysis" },
  { value: "smartpls-analysis", bn: "SmartPLS অ্যানালাইসিস", en: "SmartPLS Analysis" },
  { value: "chapter-4", bn: "রেজাল্ট ইন্টারপ্রেটেশন ও Chapter 4", en: "Result Interpretation & Chapter 4" },
  { value: "other", bn: "অন্যান্য / কাস্টম কাজ", en: "Other / Custom work" },
];

export const FAQS = [
  {
    q: { bn: "আপনার কাজ কত সময়ে সম্পন্ন হয়?", en: "How long does my task take?" },
    a: {
      bn: "সাধারণ অ্যাসাইনমেন্ট ২–৪ দিন, SPSS/SmartPLS অ্যানালাইসিস ২–৫ দিন এবং পূর্ণ থিসিস ২–৪ সপ্তাহ সময়। অর্ডার করার সময় আপনি নিজের ডেডলাইন দিতে পারেন।",
      en: "Standard assignments take 2–4 days, SPSS/SmartPLS analysis 2–5 days and full theses 2–4 weeks. You can set your own deadline when ordering.",
    },
  },
  {
    q: { bn: "আমার ডেটা ও তথ্য কি নিরাপদ?", en: "Is my data safe?" },
    a: {
      bn: "হ্যাঁ। আপনার ফাইল ও ব্যক্তিগত তথ্য শুধুমাত্র অর্ডার সম্পাদনের জন্য ব্যবহার করা হয় এবং কোনো তৃতীয় পক্ষের সাথে শেয়ার করা হয় না। ডেলিভারির পর ফাইল মুছে ফেলা যায়।",
      en: "Yes. Your files and personal information are used only to complete your order and never shared with third parties. Files can be deleted after delivery on request.",
    },
  },
  {
    q: { bn: "রিভিশন কি বিনামূল্যে?", en: "Are revisions free?" },
    a: {
      bn: "হ্যাঁ, ডেলিভারির ১৪ দিনের মধ্যে ছোটখাটো রিভিশন (ফরম্যাট, ছোট সংশোধন) বিনামূল্যে। নতুন বিশ্লেষণ বা বড় পরিবর্তন অতিরিক্ত চার্জযোগ্য।",
      en: "Yes. Minor revisions (formatting, small corrections) are free within 14 days of delivery. New analysis or major changes may carry an extra charge.",
    },
  },
  {
    q: { bn: "পেমেন্ট কীভাবে করতে হবে?", en: "How do I pay?" },
    a: {
      bn: "bKash, Nagad, Rocket বা ব্যাংক ট্রান্সফারে পেমেন্ট করে ট্রানজ্যাকশন আইডি ড্যাশবোর্ডে জমা দিন। আমরা যাচাই করে অর্ডার এগিয়ে নিই।",
      en: "Pay via bKash, Nagad, Rocket or bank transfer, then submit the transaction ID in your dashboard. We verify and continue your order.",
    },
  },
  {
    q: { bn: "রিফান্ড পাব কবে?", en: "When can I get a refund?" },
    a: {
      bn: "কাজ শুরু হওয়ার আগে বাতিল করলে ১০০% রিফান্ড। কাজ শুরু হওয়ার পরে রিফান্ড সম্পন্ন অংশের ভিত্তিতে বিবেচনা করা হয়।",
      en: "Cancel before work starts for a 100% refund. After work begins, refunds are considered based on the portion completed.",
    },
  },
  {
    q: { bn: "ফলাফল কি বুঝতে পেরে সাহায্য করেন?", en: "Do you help me understand the results?" },
    a: {
      bn: "অবশ্যই। প্রতিটি অ্যানালাইসিসের সাথে আমরা ফলাফলের সহজ ব্যাখ্যা দিই এবং ড্যাশবোর্ডে মেসেজের মাধ্যমে প্রশ্ন করার সুযোগ দিই।",
      en: "Absolutely. Every analysis includes a plain-language interpretation, and you can ask follow-up questions through dashboard messages.",
    },
  },
];

export const SAMPLES = [
  { title: { bn: "থিসিস Chapter 4 — PLS-SEM রিজাল্ট", en: "Thesis Chapter 4 — PLS-SEM Results" }, type: "Chapter 4", tag: "SmartPLS", tone: "from-sky-900 to-slate-800" },
  { title: { bn: "SPSS রিগ্রেশন আউটপুট ও ব্যাখ্যা", en: "SPSS Regression Output & Interpretation" }, type: "Analysis", tag: "SPSS", tone: "from-emerald-900 to-slate-800" },
  { title: { bn: "লিটারেচার রিভিউ (APA 7)", en: "Literature Review (APA 7)" }, type: "Writing", tag: "Assignment", tone: "from-indigo-900 to-slate-800" },
  { title: { bn: "প্রশ্নাবলী ও Cronbach's Alpha", en: "Questionnaire & Cronbach's Alpha" }, type: "Analysis", tag: "SPSS", tone: "from-teal-900 to-slate-800" },
  { title: { bn: "মডেল ডায়াগ্রাম ও হাইপোথেসিস", en: "Model Diagram & Hypotheses" }, type: "Model", tag: "SmartPLS", tone: "from-blue-900 to-slate-800" },
  { title: { bn: "রিপোর্ট ফরম্যাট ও রেফারেন্সিং", en: "Report Formatting & Referencing" }, type: "Writing", tag: "Assignment", tone: "from-cyan-900 to-slate-800" },
];

export const DEFAULT_PRICING = [
  {
    slug: "basic",
    titleBn: "Basic", titleEn: "Basic",
    subtitleBn: "সংক্ষিপ্ত অ্যাসাইনমেন্ট ও সহজ কাজ", subtitleEn: "Short assignments and simple tasks",
    price: 800, unitBn: "থেকে শুরু", unitEn: "starting at",
    featuresBn: ["১–৫ পেজ অ্যাসাইনমেন্ট", "সাধারণ SPSS ব্যাখ্যা", "৭ দিন ডেলিভারি", "১ বার মাইনর রিভিশন"],
    featuresEn: ["1–5 page assignment", "Basic SPSS interpretation", "7-day delivery", "1 minor revision"],
    featured: false, sortOrder: 1,
  },
  {
    slug: "standard",
    titleBn: "Standard", titleEn: "Standard",
    subtitleBn: "অধিকাংশ শিক্ষার্থীদের জন্য", subtitleEn: "The choice for most students",
    price: 2500, unitBn: "থেকে শুরু", unitEn: "starting at",
    featuresBn: ["৬–১৫ পেজ রিপোর্ট / Chapter", "SPSS বা SmartPLS অ্যানালাইসিস", "৩–৫ দিন ডেলিভারি", "আনলিমিটেড মাইনর রিভিশন", "সরাসরি মেসেজ সাপোর্ট"],
    featuresEn: ["6–15 page report / chapter", "SPSS or SmartPLS analysis", "3–5 day delivery", "Unlimited minor revisions", "Direct message support"],
    featured: true, sortOrder: 2,
  },
  {
    slug: "premium",
    titleBn: "Premium", titleEn: "Premium",
    subtitleBn: "থিসিস ও জটিল গবেষণার জন্য", subtitleEn: "For theses and complex research",
    price: 6500, unitBn: "থেকে শুরু", unitEn: "starting at",
    featuresBn: ["পূর্ণ থিসিস / বড় ডেটাসেট", "উন্নত মডেলিং ও bootstrapping", " Chapter 4 + সহজ ব্যাখ্যা", "অগ্রাধিকার সাপোর্ট", "জরুরি ডেলিভারি অপশন"],
    featuresEn: ["Full thesis / large dataset", "Advanced modelling & bootstrapping", "Chapter 4 + plain-language notes", "Priority support", "Express delivery option"],
    featured: false, sortOrder: 3,
  },
];

export const PAYMENT_METHODS = [
  { value: "bKash", bn: "bKash", en: "bKash", number: "01712-345678" },
  { value: "Nagad", bn: "Nagad", en: "Nagad", number: "01712-345678" },
  { value: "Rocket", bn: "Rocket", en: "Rocket", number: "01712-345678" },
  { value: "Bank Transfer", bn: "ব্যাংক ট্রান্সফার", en: "Bank Transfer", number: "Bank · AC 0000-0000-0000" },
];
