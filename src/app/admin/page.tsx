// app/dashboard/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import {
  Package,
  Heart,
  CreditCard,
  MapPin,
  Settings,
  LogOut,
  Clock,
  CheckCircle,
  Truck,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import SocialLinks from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "My Dashboard - HAFIZ SAJID SYED",
  description: "View your orders, wishlist, account details, and manage your shopping experience.",
};

export default function DashboardPage() {
  const siteName = "HAFIZ SAJID SYED";
  const currentYear = new Date().getFullYear();

  // Placeholder data
  const recentOrders = [
    {
      id: "ORD-3942",
      date: "Feb 8, 2026",
      status: "Delivered",
      total: 219.98,
      items: 2,
      icon: CheckCircle,
      color: "text-emerald-400",
    },
    {
      id: "ORD-3918",
      date: "Jan 29, 2026",
      status: "Shipped",
      total: 89.99,
      items: 1,
      icon: Truck,
      color: "text-blue-400",
    },
  ];

  const wishlistCount = 7;
  const pendingOrders = 1;

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen bg-black text-white pt-20 md:pt-24">
        {/* Header */}
        <section className="relative py-12 md:py-16 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
                  <span className="text-gradient">My Dashboard</span>
                </h1>
                <p className="mt-3 text-lg text-white/60">
                  Welcome back! Manage your orders, wishlist, and account here.
                </p>
              </div>

              <div className="px-5 py-2.5 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-white/90 text-sm font-medium">
                Hello, Customer
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/30 transition-all duration-300 hover:scale-[1.02]">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/30 to-indigo-600/30">
                    <Package className="w-6 h-6 text-blue-400" />
                  </div>
                  <span className="text-sm text-white/60">All Orders</span>
                </div>
                <h3 className="text-3xl font-bold">12</h3>
                <p className="text-white/60 mt-1">Total orders placed</p>
              </div>

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/30 transition-all duration-300 hover:scale-[1.02]">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500/30 to-orange-600/30">
                    <Heart className="w-6 h-6 text-amber-400" />
                  </div>
                  <span className="text-sm text-white/60">Wishlist</span>
                </div>
                <h3 className="text-3xl font-bold">{wishlistCount}</h3>
                <p className="text-white/60 mt-1">Saved items</p>
              </div>

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/30 transition-all duration-300 hover:scale-[1.02]">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/30 to-pink-600/30">
                    <Clock className="w-6 h-6 text-purple-400" />
                  </div>
                  <span className="text-sm text-white/60">Pending</span>
                </div>
                <h3 className="text-3xl font-bold">{pendingOrders}</h3>
                <p className="text-white/60 mt-1">Orders in progress</p>
              </div>

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/30 transition-all duration-300 hover:scale-[1.02]">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/30 to-teal-600/30">
                    <CreditCard className="w-6 h-6 text-emerald-400" />
                  </div>
                  <span className="text-sm text-white/60">Spent</span>
                </div>
                <h3 className="text-3xl font-bold">$1,842</h3>
                <p className="text-white/60 mt-1">Lifetime total</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
              {/* Recent Orders */}
              <div className="lg:col-span-2 space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl md:text-3xl font-bold">Recent Orders</h2>
                  <Link
                    href="/dashboard/orders"
                    className="text-white/70 hover:text-white flex items-center gap-2 text-sm group"
                  >
                    View All
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                <div className="space-y-6">
                  {recentOrders.map((order) => {
                    const Icon = order.icon;
                    return (
                      <div
                        key={order.id}
                        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/30 transition-all duration-300"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                          <div className="flex items-start gap-4">
                            <div className={`p-3 rounded-xl ${order.color.replace("text-", "bg-").replace("-400", "/20")}`}>
                              <Icon className={`w-6 h-6 ${order.color}`} />
                            </div>
                            <div>
                              <h3 className="font-semibold text-lg">{order.id}</h3>
                              <p className="text-white/60 text-sm mt-1">{order.date}</p>
                            </div>
                          </div>

                          <div className="flex flex-col sm:items-end gap-2">
                            <span className={`font-medium ${order.color}`}>{order.status}</span>
                            <span className="text-xl font-bold">${order.total.toFixed(2)}</span>
                            <span className="text-sm text-white/60">
                              {order.items} item{order.items !== 1 ? "s" : ""}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Account Quick Links */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-8">Account</h2>

                <div className="space-y-4">
                  {[
                    { name: "My Orders", href: "/dashboard/orders", icon: Package },
                    { name: "Wishlist", href: "/dashboard/wishlist", icon: Heart },
                    { name: "Addresses", href: "/dashboard/addresses", icon: MapPin },
                    { name: "Payment Methods", href: "/dashboard/payments", icon: CreditCard },
                    { name: "Account Settings", href: "/dashboard/settings", icon: Settings },
                    { name: "Sign Out", href: "/api/auth/signout", icon: LogOut, danger: true },
                  ].map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`flex items-center gap-4 p-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-white/30 transition-all duration-300 group ${
                        link.danger ? "hover:bg-red-950/20" : ""
                      }`}
                    >
                      <div className="p-3 rounded-xl bg-white/10">
                        <link.icon
                          className={`w-6 h-6 ${link.danger ? "text-red-400" : "text-gradient"}`}
                        />
                      </div>
                      <span
                        className={`font-medium ${link.danger ? "text-red-400 group-hover:text-red-300" : "group-hover:text-gradient"}`}
                      >
                        {link.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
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