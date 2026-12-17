import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SensorCursor from "@/components/SensorCursor";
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
  title: "AUTONOVA | IEEE RAS SBC GECI",
  description:
    "AUTONOVA is the flagship robotics, autonomous systems, and embedded intelligence conclave organized by IEEE RAS SBC GECI and IEEE SB GEC Idukki, supported by the IEEE RAS Chapter Initiative Grant.",
  icons: {
    icon: "/images/autonova-icon.svg",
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
        <SensorCursor />
      </body>
    </html>
  );
}
