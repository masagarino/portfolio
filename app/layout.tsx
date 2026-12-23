import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import "./globals.css";

import { siteUrl } from "@/lib/site";

const rethinkSans = Rethink_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rethink",
});

const description =
  "Full-stack engineer for online stores, web apps and the automation behind them. 14+ years of experience with teams in the UK, Australia and the US.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Marc Sagarino — Full-stack engineer",
    template: "%s",
  },
  description,
  openGraph: {
    siteName: "Marc Sagarino",
    type: "website",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${rethinkSans.variable} font-sans`}>{children}</body>
    </html>
  );
}
