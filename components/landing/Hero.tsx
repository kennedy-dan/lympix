"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="images/hero-bg.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-8"
        >
          This isn&apos;t team-building.
          <br />
          It&apos;s team{" "}
          <span className="relative inline-block">
            <span className="text-white">energy.</span>

            <motion.svg
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeInOut", delay: 1 }}
              className="absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)] overflow-visible pointer-events-none"
              viewBox="0 0 200 60"
              preserveAspectRatio="none"
              fill="none"
            >
              <motion.ellipse
                cx="100"
                cy="30"
                rx="95"
                ry="26"
                stroke="#4ade80"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, ease: "easeInOut", delay: 1 }}
              />
            </motion.svg>
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/signup"
            className="bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-red-500/30"
          >
            Join Lympics
          </Link>

          <Link
            href="/events"
            className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-4 rounded-xl text-base backdrop-blur-sm transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Explore Events
          </Link>
        </motion.div>
      </div>
    </section>
  );
}