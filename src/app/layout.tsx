import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DeCypher - Understand Every Crypto Transaction",
  description: "Browser extension that translates smart contract calldata into clear, human-readable explanations in real time using a local LLM. Classify risk levels and spot dangerous permissions.",
  keywords: ["crypto", "web3", "smart contracts", "security", "browser extension", "DeFi", "transaction decoder"],
  openGraph: {
    title: "DeCypher - Understand Every Crypto Transaction",
    description: "Stop signing what you don't understand. Real-time smart contract translation powered by local AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground">{children}</body>
    </html>
  );
}
