import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";

const oswald = Oswald({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-oswald" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "DryShine — Dubinsko čišćenje",
  description: "Dubinsko čišćenje automobila, tepiha i namještaja u Splitu.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hr" className={`${oswald.variable} ${inter.variable}`}>
      <body className="bg-background text-body font-body antialiased">{children}</body>
    </html>
  );
}
