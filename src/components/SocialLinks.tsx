"use client";

import Link from "next/link";
import { 
  Twitter, 
  Instagram, 
  Linkedin, 
  Github, 
  Facebook,
  Mail 
} from "lucide-react";

const socialLinks = [
  {
    name: "Twitter",
    href: "https://twitter.com/yourusername",
    icon: Twitter,
    hoverColor: "hover:text-sky-400",
  },
  {
    name: "Instagram",
    href: "https://instagram.com/yourusername",
    icon: Instagram,
    hoverColor: "hover:text-pink-500",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/yourusername",
    icon: Linkedin,
    hoverColor: "hover:text-blue-500",
  },
  {
    name: "GitHub",
    href: "https://github.com/yourusername",
    icon: Github,
    hoverColor: "hover:text-gray-300",
  },
  {
    name: "Facebook",
    href: "https://facebook.com/yourusername",
    icon: Facebook,
    hoverColor: "hover:text-blue-600",
  },
  {
    name: "Email",
    href: "mailto:your.email@example.com",
    icon: Mail,
    hoverColor: "hover:text-red-400",
  },
];

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-4 md:gap-6">
      {socialLinks.map((social) => {
        const Icon = social.icon;

        return (
          <Link
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            className={`
              relative group p-2 rounded-full
              text-white/70 transition-all duration-300
              hover:scale-110 active:scale-95
              ${social.hoverColor}
            `}
          >
            {/* Background hover effect */}
            <div className="
              absolute inset-0 rounded-full 
              bg-white/5 backdrop-blur-sm 
              opacity-0 group-hover:opacity-100 
              transition-opacity duration-300
            " />

            {/* Icon */}
            <Icon 
              size={24} 
              className="relative z-10 transition-transform duration-300 group-hover:rotate-12"
            />
          </Link>
        );
      })}
    </div>
  );
}