import type { Metadata } from "next";
import Script from "next/script";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import ToastProvider from "@/components/ToastProvider";

const siteUrl = "https://www.webcodezen.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "WebCodeZen Solutions | AI-Powered Digital Transformation",
    template: "%s | WebCodeZen Solutions",
  },
  description: "WebCodeZen Solutions delivers AI-powered, customized, compliance-driven digital transformation — AI-native architecture, Agentic AI, and cloud-first engineering for enterprises that want to scale, automate, and decide in real time.",
  keywords: ["AI-powered digital transformation", "Agentic AI", "AI-native architecture", "custom software development", "mobile app development", "AI development", "digital marketing", "cloud-first engineering", "WebCodeZen"],
  authors: [{ name: "WebCodeZen Solutions", url: siteUrl }],
  creator: "WebCodeZen Solutions",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "WebCodeZen Solutions",
    title: "WebCodeZen Solutions | AI-Powered Digital Transformation",
    description: "AI-native, Agentic AI, cloud-first engineering for enterprises that want to scale, automate, and make real-time intelligent decisions.",
    images: [{ url: "/assets/images/logo/webcodezen_logo.png", width: 1200, height: 630, alt: "WebCodeZen Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "WebCodeZen Solutions | AI-Powered Digital Transformation",
    description: "AI-native, Agentic AI, cloud-first engineering for enterprises that want to scale, automate, and decide in real time.",
    images: ["/assets/images/logo/webcodezen_logo.png"],
  },
  icons: {
    icon: "/assets/images/logo/icon_transparent_trimmed.webp",
    apple: "/assets/images/logo/icon_transparent_trimmed.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="no-js" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme on load */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t);})();` }} />
        <link rel="icon" type="image/svg+xml" href="/assets/images/hero/64 PX.svg" />
        <link rel="apple-touch-icon" href="/assets/images/hero/64 PX.svg" />
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/tekmino-icon.css" />
        <link rel="stylesheet" href="/assets/css/swiper.min.css" />
        <link rel="stylesheet" href="/assets/css/meanmenu.css" />
        <link rel="stylesheet" href="/assets/css/main.css" />
      </head>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <ToastProvider />
        <Script src="/assets/js/gsap-scroll-smoother.js" strategy="beforeInteractive" />
        <Script src="/assets/js/gsap-split-text.min.js" strategy="beforeInteractive" />
        <Script id="zsiq-init" strategy="lazyOnload">{`window.$zoho=window.$zoho||{};$zoho.salesiq=$zoho.salesiq||{ready:function(){}}`}</Script>
        <Script id="zsiqscript" src="https://salesiq.zohopublic.com/widget?wc=siq359fff63692761ba91bd6c74a355f30ca17abf7abbdbc6e704028b769ee28f80" strategy="lazyOnload" />
      </body>
    </html>
  );
}
