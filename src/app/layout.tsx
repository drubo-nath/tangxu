import type { Metadata } from "next";
import "@fontsource/newsreader/300.css";
import "@fontsource/newsreader/400.css";
import "@fontsource/newsreader/500.css";
import "@fontsource/newsreader/600.css";
import "@fontsource/newsreader/300-italic.css";
import "@fontsource/newsreader/400-italic.css";
import "@fontsource/newsreader/500-italic.css";
import "@fontsource/newsreader/600-italic.css";
import "@fontsource/plus-jakarta-sans/300.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "./globals.css";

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
      className="scroll-smooth"
    >
      <body className="min-h-screen bg-[#faf9f7] text-[#1a1a1a] antialiased selection:bg-[#9B2335]/15 selection:text-[#1a1a1a]">
        {children}
      </body>
    </html>
  );
}
