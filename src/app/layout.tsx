import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import { siteName, siteOrigin } from "@/lib/site";
import "./globals.css";

const title = `${siteName} | Astrophysics & AI Research`;
const description = "William Eric Olson is an undergraduate researcher at UT San Antonio studying active galactic nuclei, machine learning for astronomy, and radio technosignatures.";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title,
  description,
  openGraph: {
    title,
    description,
    siteName,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col">{children}<AnalyticsEvents /><Analytics /></body>
    </html>
  );
}
