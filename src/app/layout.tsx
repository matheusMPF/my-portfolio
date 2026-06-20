import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";

import { GoogleAnalyticsEvents } from "@/components/analytics/GoogleAnalyticsEvents";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "@/constants/site";
import { THEME_STORAGE_KEY } from "@/constants/theme";

import "./globals.css";

const themeScript = `
  (() => {
    const systemTheme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    let initialTheme = systemTheme;

    try {
      const savedTheme = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
      if (savedTheme === "dark" || savedTheme === "light") initialTheme = savedTheme;
    } catch (_) {}

    document.documentElement.dataset.theme = initialTheme;
  })();
`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const googleAnalyticsId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID;
const hasValidGoogleAnalyticsId =
  googleAnalyticsId !== undefined && /^G-[A-Z0-9]+$/.test(googleAnalyticsId);

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning className="flex min-h-full flex-col">
        <Header />
        {children}
        <Footer />
        {hasValidGoogleAnalyticsId ? <GoogleAnalyticsEvents /> : null}
      </body>
      {hasValidGoogleAnalyticsId ? (
        <GoogleAnalytics gaId={googleAnalyticsId} />
      ) : null}
    </html>
  );
}
