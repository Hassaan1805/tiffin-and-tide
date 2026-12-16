import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import type { ReactNode } from "react";

import { Analytics } from "@/components/analytics";
import { MotionProvider } from "@/components/providers/motion-provider";
import { siteConfig } from "@/config/site";
import { t } from "@/lib/i18n";
import { validateContent } from "@/lib/menu";
import { getThemeCss, getThemeTokens } from "@/lib/theme";

import "./globals.css";

/* Fail fast: a typo in config/site.ts or data/menu.ts stops the build here. */
const problems = validateContent();
if (problems.length > 0) {
  throw new Error(`Content problems in config/site.ts or data/menu.ts:\n- ${problems.join("\n- ")}`);
}

/* Latin only: prices (₹) are always set in Inter, so the display font skips latin-ext and saves two preloads. */
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

/* latin-ext carries the ₹ glyph. */
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const { seo, brand } = siteConfig;

export const metadata: Metadata = {
  metadataBase: new URL(seo.siteUrl),
  title: { default: seo.defaultTitle, template: seo.titleTemplate },
  description: seo.description,
  applicationName: brand.name,
  keywords: seo.keywords,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: brand.name,
    title: seo.defaultTitle,
    description: seo.description,
    images: [{ url: seo.ogImage.src, width: seo.ogImage.width, height: seo.ogImage.height, alt: t(seo.ogImage.alt) }],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.defaultTitle,
    description: seo.description,
    images: [seo.ogImage.src],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: getThemeTokens().bg,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={siteConfig.i18n.defaultLocale} className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        {/* Theme tokens from config, inlined so there is no flash of the wrong colours. */}
        <style dangerouslySetInnerHTML={{ __html: getThemeCss() }} />
      </head>
      <body className="min-h-dvh bg-bg text-text">
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
