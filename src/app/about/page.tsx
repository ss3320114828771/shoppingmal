// app/about/page.tsx

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Users, Zap, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import SocialLinks from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "About Us - HAFIZ SAJID SYED",
  description:
    "Learn more about HAFIZ SAJID SYED — our mission, values, and commitment to delivering premium quality products with modern design.",
  openGraph: {
    title: "About | HAFIZ SAJID SYED",
    description: "Discover the story behind our passion for quality, craftsmanship, and innovation.",
    url: "https://www.hafizsajidsyed.com/about",
    images: ["/og-about.jpg"], // ← replace with your real image later
  },
};

export default function AboutPage() {
  const siteName = "HAFIZ SAJID SYED";
  const currentYear = new Date().getFullYear();

  const values = [
    {
      icon: Zap,
      title: "Innovation",
      description: "We constantly push boundaries to bring you the latest in design and technology.",
    },
    {
      icon: ShieldCheck,
      title: "Quality First",
      description: "Every product is crafted with premium materials and rigorous attention to detail.",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Your satisfaction drives everything we do — from selection to support.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for perfection in every aspect of our products and service.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen bg-black text-white pt-20 md:pt-24">
        {/* Hero Section */}
        <section className="relative py-16 md:py-32 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight">
              <span className="text-gradient">About Us</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              At <span className="text-gradient font-semibold">{siteName}</span>, we believe in combining modern aesthetics with uncompromising quality to create products that stand the test of time.
            </p>
          </div>
        </section>

        {/* Story / Mission */}
        <section className="py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Text Content */}
              <div className="space-y-8">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                  Our Story
                </h2>

                <div className="space-y-6 text-white/80 leading-relaxed">
                  <p>
                    Founded by Hafiz Sajid Syed with a vision to bring premium, thoughtfully designed products to people who value both style and substance.
                  </p>
                  <p>
                    What started as a small passion project has grown into a trusted name in quality craftsmanship, modern minimalism, and exceptional user experience.
                  </p>
                  <p>
                    Every item in our collection is selected or created with one goal in mind: to elevate your everyday life through design, durability, and innovation.
                  </p>
                </div>

                <div className="pt-4">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold hover:opacity-90 transition-opacity group"
                  >
                    Explore Our Collection
                    <ArrowRight className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Image / Visual */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40">
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/images/about-hero.jpg" // ← replace with your actual image
                    alt="Hafiz Sajid Syed - Our Story"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-black to-black/80 border-t border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="text-center mb-16 md:mb-20">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                Our Core Values
              </h2>
              <p className="mt-5 text-lg md:text-xl text-white/60 max-w-3xl mx-auto">
                The principles that guide everything we create and every decision we make.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={index}
                    className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-white/30 transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="mb-6 inline-flex p-4 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20">
                      <Icon className="w-8 h-8 text-gradient" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-white/70">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA / Closing */}
        <section className="py-20 md:py-32">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
              Ready to experience the difference?
            </h2>
            <p className="text-lg md:text-xl text-white/70 mb-10">
              Join thousands of satisfied customers who choose quality, design, and reliability.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/products"
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold hover:opacity-90 transition-opacity"
              >
                Shop Now
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 rounded-xl border border-white/30 text-white hover:bg-white/5 transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </section>

        {/* Footer teaser */}
        <section className="py-16 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
              <p className="text-white/60">
                © {currentYear} {siteName}. All rights reserved.
              </p>
              <SocialLinks />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}