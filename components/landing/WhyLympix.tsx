"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function WhyLympix() {
  return (
    <section className="relative bg-[#1c1208] overflow-hidden py-16 px-6 min-h-[520px] flex items-center">
      {/* Swirl background pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100 260 Q200 -100 500 260 Q800 620 1100 260 Q1400 -100 1600 260" stroke="#3d2b10" strokeWidth="80" fill="none"/>
          <path d="M-100 400 Q200 40 500 400 Q800 760 1100 400 Q1400 40 1600 400" stroke="#3d2b10" strokeWidth="60" fill="none"/>
          <path d="M-100 120 Q200 -240 500 120 Q800 480 1100 120 Q1400 -240 1600 120" stroke="#3d2b10" strokeWidth="50" fill="none"/>
        </svg>
      </div>

      {/* Decorative asterisk top right */}
      <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-10 right-10 text-[#a8d5a2] text-5xl font-bold select-none pointer-events-none"
      >
        ✳
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#a8d5a2] leading-tight">
            Why Lympix exists?
          </h2>
          <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-md">
            We&apos;re done with trust falls and icebreakers. Lympix is a corporate uprising — real competition, real sweat, real camaraderie. This is where people come alive.
          </p>
          <div>
            <Link
              href="/about"
              className="inline-block border border-white/30 text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-white/10 transition-all duration-200"
            >
              Learn More
            </Link>
          </div>
        </motion.div>

        {/* Right: Collage + curly arrow */}
        <div className="relative flex items-center justify-center min-h-[380px]">
          {/* Curly arrow SVG pointing from left to bottom-right photo */}
          <div>
            <img src='images/arrowhome.svg' />
          </div>

          {/* Photo 1 — top, slightly rotated left */}
          <motion.div
            initial={{ opacity: 0, y: -20, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            style={{ transform: "rotate(-3deg)" }}
          >
            <img src='/images/lympixexist.png' />
          </motion.div>

       

          {/* Splatter decorations */}
          <div className="absolute top-[30%] left-[35%] w-5 h-5 bg-[#1c1208] rounded-full opacity-80 z-40 pointer-events-none" />
          <div className="absolute top-[28%] left-[38%] w-3 h-3 bg-[#1c1208] rounded-full opacity-70 z-40 pointer-events-none" />
          <div className="absolute bottom-[35%] right-[25%] w-4 h-4 bg-[#1c1208] rounded-full opacity-80 z-40 pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
