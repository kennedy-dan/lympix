"use client";

import { motion } from "framer-motion";
import { GiWeightLiftingUp, GiMuscleUp, GiRun, GiBiceps } from "react-icons/gi";

const values = [
  {
    icon: GiWeightLiftingUp,
    title: "Energy Over Everything",
    body: "We exist to recharge. Every event, every game, every moment is designed to make you feel more alive than your Monday meeting ever could.",
  },
  {
    icon: GiMuscleUp,
    title: "Belonging Before Buying",
    body: "You don't need a ticket to be part of Lympix. Explore, discover, connect. The community comes first — transactions come when you're ready.",
  },
  {
    icon: GiRun,
    title: "Competition With Purpose",
    body: "We're not here to play pretend. Real sweat, real strategy, real results. The kind of competition that builds bonds, not barriers.",
  },
  {
    icon: GiBiceps,
    title: "Anti-Boring Corporate",
    body: "Trust falls? Pass. Icebreakers? Absolutely not. We are the antidote to everything you hate about corporate events. Welcome to the uprising.",
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
};

const cardVariants: any = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function WhatWeStandFor() {
  return (
    <section
      className="relative bg-[#2d4a1e] py-20 px-6 overflow-hidden"
    >
      {/* Swirl background */}
      <div className="absolute inset-0 opacity-100 pointer-events-none overflow-hidden">
        <svg width="100%" height="100%" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" fill="none">
          <path d="M-200 350 Q300 -100 700 350 Q1100 800 1500 350 Q1900 -100 2000 350" stroke="#ffffff07" strokeWidth="140" fill="none"/>
          <path d="M-200 550 Q300 100 700 550 Q1100 1000 1500 550" stroke="#ffffff05" strokeWidth="100" fill="none"/>
          <path d="M-200 150 Q300 -300 700 150 Q1100 600 1500 150" stroke="#ffffff04" strokeWidth="80" fill="none"/>
          {/* Right-side large swirl */}
          <path d="M1100 -50 Q1450 200 1300 450 Q1150 700 1400 900" stroke="#ffffff06" strokeWidth="120" fill="none"/>
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold text-white text-center mb-12"
        >
          What We Stand For
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {values.map(({ icon: Icon, title, body }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className="bg-white/10 border border-white/15 backdrop-blur-sm rounded-2xl p-7 flex flex-col gap-4"
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center">
                <Icon size={48} className="text-white/80" />
              </div>

              {/* Title */}
              <h3 className="text-white font-bold text-xl leading-snug">
                {title}
              </h3>

              {/* Body */}
              <p className="text-white/65 text-sm md:text-base leading-relaxed">
                {body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
