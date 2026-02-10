// app/page.tsx

import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialLinks from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "HAFIZ SAJID SYED",
  description:
    "Premium products with modern design and exceptional craftsmanship. Built with passion, delivered with precision.",
  openGraph: {
    title: "HAFIZ SAJID SYED",
    description:
      "Premium products with modern design and exceptional craftsmanship. Built with passion, delivered with precision.",
    url: "https://www.hafizsajidsyed.com", // ← update later
    siteName: "HAFIZ SAJID SYED",
    images: [
      {
        url: "/n1.jpeg",
        width: 1200,
        height: 630,
        alt: "HAFIZ SAJID SYED",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HAFIZ SAJID SYED",
    description:
      "Premium products with modern design and exceptional craftsmanship. Built with passion, delivered with precision.",
    // creator: "@yourusername", // optional
  },
};

export default function Home() {
  const currentYear = new Date().getFullYear();
  const siteName = "HAFIZ SAJID SYED";

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen bg-black text-white overflow-x-hidden">
        {/* Hero Section */}
        <Hero />

        {/* Quick spacer + next section placeholder */}
        <section className="relative z-10 py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="text-center space-y-6 md:space-y-8">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                <span className="text-gradient">Discover Premium Quality</span>
              </h2>

              <p className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto">
                Explore our carefully curated collection of modern, high-quality products designed
                for those who value both style and substance.
              </p>

              <div className="pt-8">
                <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white/80">
                  <span>Featured Collections Coming Soon</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom social links + copyright */}
        <section className="relative z-10 py-16 md:py-24 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <p className="text-white/60">
                  © {currentYear} {siteName}. All rights reserved.
                </p>
              </div>

              <SocialLinks />
            </div>
          </div>
        </section>

        {/* Subtle background gradients */}
        <div className="fixed inset-0 pointer-events-none z-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(59,130,246,0.08),transparent_40%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_30%,rgba(236,72,153,0.06),transparent_40%)]" />
        </div>
      </main>
    </>
  );
}