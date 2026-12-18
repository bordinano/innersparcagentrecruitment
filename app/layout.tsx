import type { Metadata } from "next";
import { Caveat, Cinzel_Decorative, Montserrat } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/app/components/ScrollProgress";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-montserrat", display: "swap" });
const cinzel = Cinzel_Decorative({ subsets: ["latin"], weight: ["700"], variable: "--font-cinzel", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });

export const metadata: Metadata = {
  title: "Free Real Estate Blueprint | InnerSPARC Realty Corporation",
  description: "Kunin ang free step-by-step Blueprint para sa unang hakbang mo sa real estate.",
  openGraph: {
    title: "Free Real Estate Blueprint | InnerSPARC Realty Corporation",
    description: "Kunin ang free step-by-step Blueprint para sa unang hakbang mo sa real estate.",
    locale: "en_PH",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-PH" className={`${montserrat.variable} ${cinzel.variable} ${caveat.variable}`}>
      <body>
        {children}
        <ScrollProgress />
      </body>
    </html>
  );
}
