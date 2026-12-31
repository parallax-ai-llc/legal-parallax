import type { Metadata } from "next";
import Script from "next/script";
import { Instrument_Serif, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { DeferredGoogleFont } from '@/components/deferred-google-font';
import { AsciiField } from "@/components/ascii/ascii-field";
import { AndroidAppBanner } from '@/components/android-app-banner';
import "../globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  fallback: ["Noto Serif KR", "Times New Roman", "serif"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  fallback: ["ui-monospace", "Consolas", "monospace"],
});

export const metadata: Metadata = {
  title: {
    default: "Legal Parallax",
    template: "%s | Legal Parallax",
  },
  description: "Explore history, law, and global events from multiple perspectives",
  keywords: ["history", "law", "legal", "cases", "comparative law"],
  authors: [{ name: "Parallax AI" }],
  creator: "Parallax AI",
  /** Naver Search Advisor site ownership. */
  verification: { other: { "naver-site-verification": "cd347088c2821f4e65b700988be837d512d8d915" } },
  metadataBase: new URL("https://historical.parallax.kr"),
  openGraph: {
    title: "Legal Parallax",
    description: "Explore history, law, and global events from multiple perspectives",
    url: "https://historical.parallax.kr",
    siteName: "Legal Parallax",
    type: "website",
    locale: "en_US",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Legal Parallax" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Legal Parallax",
    description: "Explore history, law, and global events from multiple perspectives",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand-mark.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-64x64.png", sizes: "64x64", type: "image/png" },
      { url: "/favicon-128x128.png", sizes: "128x128", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
};

// Static export: prerender every locale (there is no middleware to read it per request).
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Load Google Sans Flex without blocking first paint (see component). */}
        <DeferredGoogleFont />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-5SN32GV096" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-5SN32GV096', { service: 'legal' });
          `}
        </Script>
      </head>
      <body className={`${instrumentSerif.variable} ${geistMono.variable} font-sans antialiased`}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <NextIntlClientProvider messages={messages}>
            <AsciiField />
            <div id="main-content" role="main" tabIndex={-1}>
              {children}
            </div>
            <AndroidAppBanner />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
