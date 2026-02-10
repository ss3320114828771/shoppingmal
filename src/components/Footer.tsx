import Link from "next/link";
import { Youtube, Facebook, Twitter, Github, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black/60 border-t border-white/10 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-bold text-gradient mb-4">Store</h3>
            <ul className="space-y-3 text-gray-300">
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/cart">Cart</Link></li>
              <li><Link href="/about">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gradient mb-4">Support</h3>
            <ul className="space-y-3 text-gray-300">
              <li><Link href="/contact">Contact</Link></li>
              <li>FAQ</li>
              <li>Returns</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gradient mb-4">Admin</h3>
            <ul className="space-y-3 text-gray-300">
              <li><Link href="/admin">Dashboard</Link></li>
              <li>Orders</li>
              <li>Products</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gradient mb-4">Follow Us</h3>
            <div className="flex space-x-5 mt-4">
              <a href="https://youtube.com" target="_blank" className="hover:text-red-500 transition-colors"><Youtube size={28} /></a>
              <a href="https://facebook.com" target="_blank" className="hover:text-blue-500 transition-colors"><Facebook size={28} /></a>
              <a href="https://x.com" target="_blank" className="hover:text-sky-400 transition-colors"><Twitter size={28} /></a>
              <a href="https://github.com" target="_blank" className="hover:text-white transition-colors"><Github size={28} /></a>
              <a href="https://wa.me/923001234567" target="_blank" className="hover:text-green-500 transition-colors"><MessageCircle size={28} /></a>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-500 pt-8 border-t border-white/5">
          © {new Date().getFullYear()} Hafiz Sajid Syed Shopping Mall. All rights reserved.
        </div>
      </div>
    </footer>
  );
}