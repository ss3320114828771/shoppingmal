// app/cart/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import Navbar from "@/components/Navbar";
import SocialLinks from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "Cart - HAFIZ SAJID SYED",
  description: "View and manage items in your shopping cart. Proceed to checkout or continue shopping.",
  openGraph: {
    title: "Cart | HAFIZ SAJID SYED",
    description: "Review your selected products and complete your purchase.",
    url: "https://www.hafizsajidsyed.com/cart",
    images: ["/og-cart.jpg"],
  },
};

export default function CartPage() {
  const cartItems = [
    {
      id: 1,
      name: "Minimalist Wireless Earbuds",
      price: 89.99,
      quantity: 1,
      image: "/images/products/earbuds.jpg",
      color: "Matte Black",
    },
    {
      id: 4,
      name: "Mechanical Keyboard - RGB",
      price: 129.99,
      quantity: 2,
      image: "/images/products/keyboard.jpg",
      color: "White / RGB",
    },
    {
      id: 6,
      name: "Noise-Cancelling Headphones",
      price: 199.99,
      quantity: 1,
      image: "/images/products/headphones.jpg",
      color: "Midnight Blue",
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  const currentYear = new Date().getFullYear();
  const siteName = "HAFIZ SAJID SYED";

  const formatPrice = (num: number) => num.toFixed(2);

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen bg-black text-white pt-20 md:pt-24">
        <section className="relative py-16 md:py-24 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight">
              <span className="text-gradient">Your Cart</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/60 max-w-3xl mx-auto">
              Review and manage the items you've added to your cart before proceeding to checkout.
            </p>
          </div>
        </section>

        <section className="py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            {cartItems.length === 0 ? (
              <div className="text-center py-20 md:py-32">
                <div className="inline-flex p-6 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-8">
                  <ShoppingBag size={64} className="text-white/40" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Your cart is empty
                </h2>
                <p className="text-lg text-white/60 mb-10 max-w-md mx-auto">
                  Looks like you haven't added any products yet. Let's change that!
                </p>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold hover:opacity-90 transition-opacity"
                >
                  Start Shopping
                  <ArrowRight size={20} />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-6">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row gap-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-colors"
                    >
                      <div className="relative w-full sm:w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="128px"
                        />
                      </div>

                      <div className="flex-1 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div>
                            <h3 className="font-semibold text-lg group-hover:text-gradient transition-colors">
                              {item.name}
                            </h3>
                            <p className="text-white/60 text-sm mt-1">{item.color}</p>
                          </div>
                          <p className="text-xl font-bold text-white whitespace-nowrap">
                            ${formatPrice(item.price * item.quantity)}
                          </p>
                        </div>

                        <div className="flex items-center justify-between sm:justify-start gap-8">
                          <div className="flex items-center bg-white/5 border border-white/20 rounded-lg overflow-hidden">
                            <button aria-label="Decrease quantity" className="px-4 py-2 text-white/80 hover:text-white transition-colors">
                              <Minus size={18} />
                            </button>
                            <span className="px-4 py-2 text-white font-medium min-w-[3rem] text-center">
                              {item.quantity}
                            </span>
                            <button aria-label="Increase quantity" className="px-4 py-2 text-white/80 hover:text-white transition-colors">
                              <Plus size={18} />
                            </button>
                          </div>

                          <button
                            aria-label="Remove item"
                            className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors text-sm"
                          >
                            <Trash2 size={18} />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 sticky top-24">
                    <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

                    <div className="space-y-4 mb-8">
                      <div className="flex justify-between text-white/80">
                        <span>Subtotal ({cartItems.length} items)</span>
                        <span>${formatPrice(subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-white/80">
                        <span>Shipping</span>
                        <span>{shipping === 0 ? "Free" : `$${formatPrice(shipping)}`}</span>
                      </div>
                      <div className="border-t border-white/10 pt-4 mt-4">
                        <div className="flex justify-between text-xl font-bold">
                          <span>Total</span>
                          <span>${formatPrice(total)}</span>
                        </div>
                      </div>
                    </div>

                    <button className="w-full py-4 bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-3 group mb-6">
                      Proceed to Checkout
                      <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </button>

                    <Link
                      href="/products"
                      className="block text-center text-white/70 hover:text-white transition-colors text-sm"
                    >
                      ← Continue Shopping
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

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