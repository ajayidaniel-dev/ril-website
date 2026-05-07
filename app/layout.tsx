import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SITE_NAME } from "@/constants/site";
import { getSiteUrl } from "@/lib/env";
import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SITE_NAME,
    template: `%s · ${SITE_NAME}`,
  },
  description:
    "Production-ready Next.js App Router starter with TypeScript, Tailwind CSS v4, and scalable project structure.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description:
      "Production-ready Next.js App Router starter with TypeScript and Tailwind CSS v4.",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description:
      "Production-ready Next.js App Router starter with TypeScript and Tailwind CSS v4.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f5f5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <SiteHeader />
          {/* Hero overlap: first block pulls up by SiteHeader row height (see SITE_HEADER_HEIGHT_PX). */}
          <main className="flex flex-1 flex-col [&>*:first-child]:-mt-[84px]">
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
