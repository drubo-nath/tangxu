import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TANGXU 唐叙 | Silk Road Expedition Atelier",
  description:
    "Private archaeological permits, chartered Gobi crossings, and high-altitude Taoist retreats across Xi'an, Shaanxi, and Gansu.",
  keywords: [
    "Tangxu Travel",
    "Bespoke Silk Road",
    "Xi'an luxury travel",
    "Private Terracotta Warriors clearance",
    "Dunhuang Mogao private access",
    "Shaanxi Gansu expedition",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plusJakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#faf9f7] text-[#1a1a1a] antialiased selection:bg-[#9B2335]/15 selection:text-[#1a1a1a]">
        {children}
      </body>
    </html>
  );
}
