"use client";

import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="relative w-full overflow-hidden h-screen" >
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-bottom bg-no-repeat"
        style={{
          backgroundImage: `url("/images/abouthero.png")`,
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Text — left-aligned, vertically centred */}
      <div className="relative z-10 flex  w-full  justify-center items-center min-h-[820px] px-8 md:px-16 lg:px-24">
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="text-4xl text-center md:text-5xl lg:text-6xl font-extrabold text-white leading-tight max-w-3xl"
        >
          We&apos;re Not Team-Building.
          <br />
          We&apos;re Team-Unleashing.
        </motion.h1>
      </div>
    </section>
  );
}