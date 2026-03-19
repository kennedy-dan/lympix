"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiX, FiMenu } from "react-icons/fi";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-black/70 backdrop-blur-md shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <img src="/images/logo.png" alt="Lympics Logo" className="" />
          </Link>

          {/* Center Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/events"
              className="text-white text-sm font-medium hover:text-green-400 transition-colors duration-200"
            >
              Discover Events
            </Link>
            <Link
              href="/about"
              className="text-white text-sm font-medium hover:text-green-400 transition-colors duration-200"
            >
              About Us
            </Link>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setSearchOpen(true)}
              className="text-white hover:text-green-400 transition-colors"
            >
              <FiSearch size={20} />
            </button>
            <Link
              href="/login"
              className="text-white text-sm font-medium hover:text-green-400 transition-colors"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-red-500 hover:bg-red-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Join Lympics
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-black/90 backdrop-blur-md border-t border-white/10 px-6 pb-6 flex flex-col gap-4"
            >
              <Link href="/events" className="text-white pt-4 hover:text-green-400 transition-colors">
                Discover Events
              </Link>
              <Link href="/about" className="text-white hover:text-green-400 transition-colors">
                About Us
              </Link>
              <Link href="/login" className="text-white hover:text-green-400 transition-colors">
                Login
              </Link>
              <Link
                href="/signup"
                className="bg-red-500 text-white font-semibold px-5 py-2.5 rounded-lg text-center"
              >
                Join Lympics
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center px-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-2xl"
            >
              <div className="flex items-center bg-white/10 border border-white/20 rounded-2xl px-5 py-4 gap-4">
                <FiSearch size={22} className="text-white/60" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search events, teams..."
                  className="flex-1 bg-transparent text-white placeholder-white/40 text-lg outline-none"
                />
                <button onClick={() => setSearchOpen(false)} className="text-white/60 hover:text-white">
                  <FiX size={22} />
                </button>
              </div>
              <p className="text-white/40 text-sm mt-3 text-center">Press ESC to close</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
