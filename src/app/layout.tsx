import type { Metadata, Viewport } from "next";
import { Fraunces, Geist } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";

import { GoogleAnalyticsEvents } from "@/components/analytics/GoogleAnalyticsEvents";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionController } from "@/components/layout/MotionController";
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
    document.documentElement.classList.add("js");
  })();
`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const googleAnalyticsId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID;
const hasValidGoogleAnalyticsId =
  googleAnalyticsId !== undefined && /^G-[A-Z0-9]+$/.test(googleAnalyticsId);

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.author}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.author,
  authors: [{ name: siteConfig.author, url: siteConfig.url }],
  creator: siteConfig.author,
  keywords: [
    "Matheus Magalhães",
    "Desenvolvedor Full Stack",
    "React",
    "Next.js",
    "TypeScript",
    "C#",
    ".NET",
    "ASP.NET",
    "Recife",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteConfig.url,
    siteName: siteConfig.author,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1224" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.author,
  jobTitle: siteConfig.role,
  url: siteConfig.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Recife",
    addressRegion: "PE",
    addressCountry: "BR",
  },
  sameAs: [siteConfig.linkedinUrl, siteConfig.githubUrl],
  knowsAbout: ["React", "Next.js", "TypeScript", "C#", ".NET", "PostgreSQL"],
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
      className={`${geistSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="flex min-h-full flex-col">
        <a
          className="sr-only z-[60] rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          href="#conteudo"
        >
          Pular para o conteúdo
        </a>
        <Header />
        {children}
        <Footer />
        <MotionController />
        {hasValidGoogleAnalyticsId ? <GoogleAnalyticsEvents /> : null}
      </body>
      {hasValidGoogleAnalyticsId ? (
        <GoogleAnalytics gaId={googleAnalyticsId} />
      ) : null}
    </html>
  );
}
