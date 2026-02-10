// app/contact/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import SocialLinks from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "Contact Us - HAFIZ SAJID SYED",
  description: "Get in touch with us for inquiries, custom orders, or support. We're here to help!",
  openGraph: {
    title: "Contact | HAFIZ SAJID SYED",
    description: "Reach out to discuss products, collaborations, or any questions you may have.",
    url: "https://www.hafizsajidsyed.com/contact",
    images: ["/og-contact.jpg"], // ← replace with your own image if desired
  },
};

export default function ContactPage() {
  const siteName = "HAFIZ SAJID SYED";
  const currentYear = new Date().getFullYear();

  // Hardcoded contact information (previously from contactInfo)
  const contactDetails = {
    email: "contact@hafizsajidsyed.com",      // ← change to your real email
    phone: "+92 300 1234567",                 // ← change to your real phone
    address: "Lahore, Punjab, Pakistan",      // ← change to your real address
    availability: "Monday – Saturday: 10:00 AM – 8:00 PM",
  };

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen bg-black text-white pt-20 md:pt-24">
        {/* Page Header */}
        <section className="relative py-16 md:py-24 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight">
              <span className="text-gradient">Get in Touch</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/60 max-w-3xl mx-auto">
              Have questions about our products, custom orders, or just want to say hello? 
              We'd love to hear from you.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Contact Information */}
              <div className="space-y-10">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Contact Information
                  </h2>
                  <p className="text-white/70 leading-relaxed">
                    We're available to answer your questions and help you find the perfect product.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                      <Mail className="w-6 h-6 text-gradient" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Email</h3>
                      <a
                        href={`mailto:${contactDetails.email}`}
                        className="text-white/70 hover:text-white transition-colors mt-1 block"
                      >
                        {contactDetails.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                      <Phone className="w-6 h-6 text-gradient" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Phone</h3>
                      <a
                        href={`tel:${contactDetails.phone.replace(/\s+/g, '')}`}
                        className="text-white/70 hover:text-white transition-colors mt-1 block"
                      >
                        {contactDetails.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                      <MapPin className="w-6 h-6 text-gradient" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Location</h3>
                      <p className="text-white/70 mt-1">{contactDetails.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                      <Clock className="w-6 h-6 text-gradient" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Availability</h3>
                      <p className="text-white/70 mt-1">{contactDetails.availability}</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="pt-4">
                  <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
                  <SocialLinks />
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-10">
                <h2 className="text-3xl font-bold mb-8">Send us a message</h2>

                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-white/80 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/40 transition-colors"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-white/40 transition-colors resize-none"
                      placeholder="Your message here..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-3 group"
                  >
                    Send Message
                    <Send className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>

                <p className="mt-6 text-sm text-white/50 text-center">
                  We'll get back to you within 24-48 hours.
                </p>
              </div>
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