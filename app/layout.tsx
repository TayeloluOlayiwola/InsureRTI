import type { Metadata } from "next";
import { Space_Mono, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "InsureRTI — Insurance Technology Infrastructure",
  description:
    "InsureRTI builds research-driven software products and custom technology solutions for insurers, brokers, reinsurers, and agents across Africa.",
  keywords: [
    "insurance technology",
    "InsurTech",
    "agricultural insurance",
    "AgricShield",
    "custom software",
    "SaaS",
    "Africa",
  ],
  openGraph: {
    title: "InsureRTI — Insurance Technology Infrastructure",
    description:
      "Research-driven software products and custom technology solutions for the insurance industry.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceMono.variable} ${inter.variable}`}
    >
      <body className="bg-bg-primary text-text-primary font-sans antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
