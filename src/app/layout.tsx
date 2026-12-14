import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { FloatingWhatsApp, Footer, Header } from "@/components/site-chrome";

export const metadata: Metadata = {
  metadataBase: new URL("https://lekhalab.com"),
  title: {
    default: "LekhaLab | Assignment Writing & SPSS/SmartPLS Data Analysis Bangladesh",
    template: "%s | LekhaLab",
  },
  description: "Trusted academic help for students and researchers in Bangladesh: assignment writing, SPSS data analysis Bangladesh, SmartPLS help, PLS-SEM and Chapter 4 report writing. Original work, on-time delivery, full confidentiality.",
  keywords: [
    "SPSS data analysis Bangladesh", "SmartPLS help", "assignment writing service", "assignment help Bangladesh",
    "thesis writing help Bangladesh", "PLS-SEM analysis", "SPSS analysis service", "Chapter 4 report writing",
    "literature review writing", "data analysis help for students", " SmartPLS bootstrapping",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    alternateLocale: "en_US",
    siteName: "LekhaLab",
    title: "LekhaLab | Assignment Writing & SPSS/SmartPLS Data Analysis",
    description: "Original, on-time and confidential academic support for students and researchers in Bangladesh.",
  },
  twitter: { card: "summary_large_image", title: "LekhaLab", description: "Assignment writing, SPSS & SmartPLS analysis help for Bangladeshi students." },
};

export const viewport: Viewport = { themeColor: "#0b2545", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body className="min-h-screen bg-white">
        <LanguageProvider>
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
