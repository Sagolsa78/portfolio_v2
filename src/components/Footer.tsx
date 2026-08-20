"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa6";
import { siteConfig, socialLinks } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-black/20 mt-20">
      <div className="container-main py-8 sm:py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex flex-col items-center md:items-start gap-2">
            <span
              className="text-lg font-bold tracking-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              {siteConfig.name}
            </span>
            <span className="text-sm text-gray-500">
              {siteConfig.title}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {[
              { icon: FaGithub, href: socialLinks.github, label: "GitHub" },
              { icon: FaLinkedin, href: socialLinks.linkedin, label: "LinkedIn" },
              { icon: FaTwitter, href: socialLinks.twitter, label: "Twitter" },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-gray-500">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Built with <Heart size={14} className="text-red-500" /> and{" "}
            <span className="text-violet-400 font-medium">Next.js</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
