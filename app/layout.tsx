import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "PRIM.E CHAPTER II - IEEE RAS SBC GECT",
  description:
    "PRIM.E Chapter II: A robotics and automation conclave by IEEE RAS SBC GECT",
  icons: {
    icon: "/images/prime3d.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased bg-[#080D0A] text-[#EBF2EE] selection:bg-[#389E44]/30 selection:text-[#EBF2EE]">
        {children}
      </body>
    </html>
  );
}
