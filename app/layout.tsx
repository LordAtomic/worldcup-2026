import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import StadiumBg from "@/components/StadiumBg";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: 'swap' });

export const metadata: Metadata = {
  title: "World Cup 2026 — Match Hub",
  description: "FIFA World Cup 2026 — All matches, live scores, standings and fixtures in IST",
  keywords: "FIFA World Cup 2026, matches IST, football schedule, live scores",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#020509',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col" style={{ color: 'var(--text)' }}>
        <StadiumBg />
        <Navbar />
        <main className="flex-1 pb-16 md:pb-0 relative" style={{ zIndex: 1 }}>
          {children}
        </main>
        <footer className="text-center py-4 text-xs hidden md:block relative" style={{ zIndex: 1, color: 'var(--muted)', borderTop: '1px solid var(--border)' }}>
          ⚽ WC 2026 Hub &nbsp;·&nbsp; All times in IST
        </footer>
      </body>
    </html>
  );
}
