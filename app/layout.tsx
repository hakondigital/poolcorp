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
  title: "POOLCORP — Commercial Pool Repair & Remediation, Sydney NSW",
  description:
    "POOLCORP delivers pool repair and remediation — leak detection, waterproofing, tile and grout repair, and underwater works for aquatic centres, gyms, health facilities, splash parks, and councils across NSW.",
  openGraph: {
    title: "POOLCORP — Commercial Pool Repair & Remediation",
    description:
      "Trusted by aquatic centres, councils, and health facilities across NSW for repair, leak detection, waterproofing, and tile and grout works.",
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
