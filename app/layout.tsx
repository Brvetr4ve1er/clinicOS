import type { Metadata, Viewport } from "next";
import {
  Montserrat,
  Inter,
  Space_Mono,
  Noto_Naskh_Arabic,
} from "next/font/google";
import { SITE } from "@/lib/constants";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { GA4 } from "@/components/analytics/GA4";
import "./globals.css";

// Display — Montserrat. Heavy weights only, used at tight tracking for confident headlines.
const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["500", "600", "700", "800"],
});

// Body — Inter. Light/regular for a calm, premium read.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-mono",
  weight: ["400", "700"],
});

const notoArabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  display: "swap",
  variable: "--font-noto-arabic",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#15514A" },
    { media: "(prefers-color-scheme: dark)", color: "#15514A" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.name,
    template: `%s | ${SITE.shortName} — Constantine`,
  },
  description:
    "Cabinet de Diabétologie et Médecine Générale du Dr Brahim Cherfia à Constantine, Algérie. Diabète, obésité, thyroïde, ECG, échographie. Prenez rendez-vous sur WhatsApp.",
  applicationName: SITE.name,
  authors: [{ name: "Dr Brahim Cherfia" }],
  generator: "Next.js",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "fr_DZ",
    alternateLocale: ["ar_DZ"],
    url: SITE.url,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      dir="ltr"
      suppressHydrationWarning
      className={`${montserrat.variable} ${inter.variable} ${spaceMono.variable} ${notoArabic.variable}`}
    >
      <body className="min-h-screen antialiased font-sans">
        <a href="#main" className="skip-link">
          Aller au contenu principal
        </a>
        <LenisProvider>{children}</LenisProvider>
        <GA4 />
      </body>
    </html>
  );
}
