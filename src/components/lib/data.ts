// lib/data.ts

// -----------------------------------------------------------------------------
// Navigation Items
// -----------------------------------------------------------------------------
export const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Cart", href: "/cart" },
  { name: "Contact", href: "/contact" },
  { name: "Admin", href: "/admin" },
] as const;

// -----------------------------------------------------------------------------
// Social Media Links
// -----------------------------------------------------------------------------
export const socialLinks = [
  {
    name: "Twitter",
    href: "https://twitter.com/yourusername",
    iconName: "Twitter" as const,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/yourusername",
    iconName: "Instagram" as const,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/yourusername",
    iconName: "Linkedin" as const,
  },
  {
    name: "GitHub",
    href: "https://github.com/yourusername",
    iconName: "Github" as const,
  },
  {
    name: "Facebook",
    href: "https://facebook.com/yourusername",
    iconName: "Facebook" as const,
  },
  {
    name: "Email",
    href: "mailto:your.email@example.com",
    iconName: "Mail" as const,
  },
] as const;

// -----------------------------------------------------------------------------
// Site Metadata / Config
// -----------------------------------------------------------------------------
export const siteConfig = {
  name: "HAFIZ SAJID SYED",
  description:
    "Premium products with modern design and exceptional craftsmanship. Built with passion, delivered with precision.",
  url: "https://www.hafizsajidsyed.com", // ← replace with your real domain
  author: "Hafiz Sajid Syed",
  email: "your.email@example.com",
  logoText: "HAFIZ SAJID SYED",
  copyright: `© ${new Date().getFullYear()} HAFIZ SAJID SYED. All rights reserved.`,
} as const;

// -----------------------------------------------------------------------------
// Hero Section Content
// -----------------------------------------------------------------------------
export const heroContent = {
  headline: {
    main: "HAFIZ SAJID SYED",
    sub: "Creative Solutions & Premium Products",
  },
  description:
    "Discover high-quality products with modern design and exceptional craftsmanship. Built with passion, delivered with precision.",
  primaryCTA: {
    text: "Explore Products",
    href: "/products",
  },
  secondaryCTA: {
    text: "Get in Touch",
    href: "/contact",
  },
} as const;

// -----------------------------------------------------------------------------
// Contact / Footer Info
// -----------------------------------------------------------------------------
export const contactInfo = {
  email: "your.email@example.com",
  phone: "+92 300 1234567",
  address: "Lahore, Punjab, Pakistan",
  availability: "Monday – Saturday: 10:00 AM – 8:00 PM",
} as const;

// -----------------------------------------------------------------------------
// Type Exports (optional but recommended)
// -----------------------------------------------------------------------------
export type NavItem = (typeof navItems)[number];
export type SocialLink = (typeof socialLinks)[number];
export type SiteConfig = typeof siteConfig;