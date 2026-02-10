// app/admin/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { 
  ShoppingCart, 
  Package, 
  Users, 
  DollarSign, 
  TrendingUp, 
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import SocialLinks from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "Admin Dashboard - HAFIZ SAJID SYED",
  description: "Admin dashboard for managing products, orders, users, and site settings.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminDashboard() {
  // Placeholder stats — in real app these would come from your database/API
  const stats = [
    {
      title: "Total Revenue",
      value: "$12,450",
      change: "+18.2%",
      icon: DollarSign,
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Orders Today",
      value: "48",
      change: "+12%",
      icon: ShoppingCart,
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "Active Products",
      value: "124",
      change: "+3",
      icon: Package,
      color: "from-purple-500 to-pink-600",
    },
    {
      title: "New Customers",
      value: "19",
      change: "+24%",
      icon: Users,
      color: "from-amber-500 to-orange-600",
    },
  ];

  const quickActions = [
    { name: "Add New Product", href: "/admin/products/new", icon: Package },
    { name: "View All Orders", href: "/admin/orders", icon: ShoppingCart },
    { name: "Manage Users", href: "/admin/users", icon: Users },
    { name: "Site Settings", href: "/admin/settings", icon: TrendingUp },
  ];

  const currentYear = new Date().getFullYear();
  const siteName = "HAFIZ SAJID SYED";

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
                  <span className="text-gradient">Admin Dashboard</span>
                </h1>
                <p className="mt-3 text-lg text-white/60">
                  Manage your store, products, orders, and more.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="px-4 py-2 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-white/80 text-sm">
                  Welcome back, Admin
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/30 transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} opacity-80`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-sm font-medium text-emerald-400">
                        {stat.change}
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold">{stat.value}</h3>
                    <p className="text-white/60 mt-1">{stat.title}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quick Actions + Recent Activity */}
        <section className="py-12 md:py-16 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Quick Actions */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-8">Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {quickActions.map((action) => {
                    const Icon = action.icon;
                    return (
                      <Link
                        key={action.name}
                        href={action.href}
                        className="group flex items-center gap-4 p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl hover:border-white/30 transition-all duration-300 hover:scale-[1.02]"
                      >
                        <div className="p-4 rounded-xl bg-white/10">
                          <Icon className="w-6 h-6 text-gradient" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg group-hover:text-gradient transition-colors">
                            {action.name}
                          </h3>
                        </div>
                        <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Recent Activity / Alerts */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-8">Recent Activity</h2>
                <div className="space-y-4">
                  {[
                    { message: "New order #394 received", time: "12 min ago", icon: ShoppingCart, color: "text-emerald-400" },
                    { message: "Product 'Wireless Earbuds' out of stock", time: "47 min ago", icon: AlertCircle, color: "text-amber-400" },
                    { message: "5 new customer registrations", time: "2 hours ago", icon: Users, color: "text-blue-400" },
                    { message: "Revenue goal reached for this week", time: "Yesterday", icon: TrendingUp, color: "text-purple-400" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-4 p-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl"
                    >
                      <div className={`p-3 rounded-lg ${item.color.replace('text-', 'bg-').replace('-400', '/20')}`}>
                        <item.icon className={`w-5 h-5 ${item.color}`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{item.message}</p>
                        <p className="text-sm text-white/50 mt-1">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer teaser */}
        <section className="py-16 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
              <p className="text-white/60">
                © {currentYear} {siteName} Admin Panel
              </p>
              <SocialLinks />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}