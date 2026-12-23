import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import "./globals.css";

const rethinkSans = Rethink_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rethink",
});

export const metadata: Metadata = {
  title: "Marc Sagarino",
  description:
    "Full-stack engineer for online stores, web apps and the automation behind them.",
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
