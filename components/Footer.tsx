"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaFacebookF, FaGooglePlusG, FaInstagram, FaYoutube } from "react-icons/fa";

const socialLinks = [
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaGooglePlusG, href: "#", label: "Google+" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0f1e] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          {/* Logo */}
          <div className="flex items-start">
            <img src="/images/logo.png" alt="Lympics Logo" className="" />
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-white/50 text-sm font-semibold mb-5 tracking-widest uppercase">
              Explore
            </h4>
            <ul className="space-y-3">
              {["About", "Events", "Past Events"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(" ", "-")}`}
                    className="text-white/80 hover:text-white transition-colors text-base font-medium"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white/50 text-sm font-semibold mb-5 tracking-widest uppercase">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="text-white/80 text-base">+1 980 971-24-19</li>
              <li>
                <a
                  href="mailto:hello@logoipsum.com"
                  className="text-white/80 hover:text-white transition-colors text-base"
                >
                  hello@logoipsum.com
                </a>
              </li>
            </ul>
          </div>

          {/* Find Us */}
          <div>
            <h4 className="text-white/50 text-sm font-semibold mb-5 tracking-widest uppercase">
              Find Us
            </h4>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-full border border-white/30 flex items-center justify-center hover:border-white/60 hover:bg-white/10 transition-all duration-200"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-sm">
          <span>© 2026 Lympix. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-white/70 transition-colors">
              Terms of Service
            </Link>
            <Link href="/privacy" className="hover:text-white/70 transition-colors">
              Privacy Policy
            </Link>
          </div>
          <Link href="/privacy" className="hover:text-white/70 transition-colors">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
