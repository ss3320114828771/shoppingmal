"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-24">
      {/* Background gradient + subtle overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.12),transparent_40%)] z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(236,72,153,0.10),transparent_40%)] z-0" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <div className="space-y-8 md:space-y-10">
          {/* Main headline with gradient */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight">
            <span className="text-gradient block">
              HAFIZ SAJID SYED
            </span>
            <span className="text-white/90 mt-2 md:mt-4 block">
              Creative Solutions & Premium Products
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl md:text-2xl text-white/60 max-w-3xl mx-auto font-light leading-relaxed">
            Discover high-quality products with modern design and exceptional craftsmanship.
            Built with passion, delivered with precision.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 md:gap-8 pt-6 md:pt-10">
            <Link
              href="/products"
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl overflow-hidden bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold text-lg transition-all hover:scale-[1.03] active:scale-95"
            >
              <span className="relative z-10">Explore Products</span>
              <ArrowRight className="relative z-10 w-5 h-5 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-30 transition-opacity" />
            </Link>

            <Link
              href="/contact"
              className="relative inline-flex items-center px-8 py-4 rounded-xl border border-white/20 text-white/90 hover:text-white font-medium text-lg transition-colors hover:bg-white/5"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>

      {/* Optional subtle scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/50 animate-pulse">
        <span className="text-sm font-medium">Scroll to explore</span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-center justify-center">
          <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}