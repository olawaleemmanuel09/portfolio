import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
import { homeTitle, homeDescription, shortName } from "@/lib/seo";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PortfolioAnalytics from "@/components/analytics/PortfolioAnalytics";
import ProjectTransition from "@/components/motion/ProjectTransition";

const atkinson = localFont({
  src: "./fonts/AtkinsonHyperlegibleNext-var.ttf",
  variable: "--font-atkinson",
  display: "swap",
  weight: "200 800",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: homeTitle,
    template: "%s | " + shortName,
  },
  description: homeDescription,
  twitter: { card: "summary_large_image", creator: "@LaoniAI" },
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={atkinson.variable}>
      <body>
        <Header />
        <ProjectTransition />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        {process.env.VERCEL_ENV === "production" && <PortfolioAnalytics />}
      </body>
    </html>
  );
}
