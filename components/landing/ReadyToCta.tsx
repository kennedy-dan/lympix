"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ReadyToCta() {
  return (
    <section 
      className="relative w-full h-[80vh]  overflow-hidden bg-cover bg-top"
      style={{ 
        // minHeight: "540px",
        backgroundImage: "url('/images/readytocompete.jpg')"
      }}
    >
      {/* Subtle dark overlay for text legibility */}
   <div
          className="absolute inset-0  bg-[linear-gradient(to_right,rgba(0,0,0,0.86)_0%,transparent_56%)]"
          style={{
            background: `linear-gradient(to top, rgba(0,0,0,${220 / 335}) 0%, transparent ${86}%)`,
          }}
        />
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full min-h-[340px] px-6 py-16 gap-4">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg"
        >
          Ready to Compete?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          viewport={{ once: true }}
          className="text-white/85 text-base md:text-lg max-w-xl leading-relaxed"
        >
          Join the movement. No commitment, no credit card. Just sign up
          and discover what happens when work meets play.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: true }}
        >
          <Link
            href="/signup"
            className="inline-block bg-red-500 hover:bg-red-600 active:scale-95 text-white font-semibold px-8 py-3.5 rounded-full text-sm transition-all duration-200 hover:scale-105 shadow-lg shadow-red-500/30 mt-2"
          >
            Join Lympics
          </Link>
        </motion.div>
      </div>
    </section>
  );
}