import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "POOLCORP — Commercial Pool Remediation & Construction, Sydney NSW",
  description:
    "POOLCORP delivers pool remediation, plant room upgrades, waterproofing, and new construction for aquatic centres, councils, schools, and commercial facilities across NSW.",
  openGraph: {
    title: "POOLCORP — Commercial Pool Remediation & Construction",
    description:
      "Trusted by councils and aquatic centres across NSW for remediation, waterproofing, and plant upgrades.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-white text-slate-900 antialiased">
        <LenisProvider>
          <Navbar />
          <ScrollProgress />
          <main className="relative">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
