"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiCalendar, FiMapPin } from "react-icons/fi";

interface HeroEvent {
  id: number;
  label: string;
  title: string;
  date: string;
  location: string;
  flyerImage: string;
  heroBg: string;
}

const heroEvents: HeroEvent[] = [
  {
    id: 1,
    label: "Upcoming Events",
    title: "Corporate Clash: Tug of War Championship",
    date: "March 3, 2026",
    location: "Ikoyi Polo club, Lagos , Nigeria",
    flyerImage: "/images/eventspagehero.png", // Replace with actual image paths
    heroBg: "from-[#1a3d0a] via-[#2d5a1e] to-[#1a3d0a]",
  },
  {
    id: 2,
    label: "Upcoming Events",
    title: "Colour Fest: The Ultimate Team Paint War",
    date: "April 7, 2026",
    location: "Ikoyi Polo club, Lagos , Nigeria",
    flyerImage: "/images/eventspagehero.png", // Replace with actual image paths
    heroBg: "from-[#1a2a4a] via-[#2d4a6e] to-[#1a2a4a]",
  },
  {
    id: 3,
    label: "Upcoming Events",
    title: "The Sprint: Corporate Relay Race",
    date: "May 18, 2026",
    location: "Tafawa Balewa Square, Lagos , Nigeria",
    flyerImage: "/images/eventspagehero.png", // Replace with actual image paths
    heroBg: "from-[#2a1a3d] via-[#4a2d5a] to-[#2a1a3d]",
  },
];

const textVariants = {
  enter: { opacity: 0, y: 20 },
  center: { opacity: 1, y: 0 },
  exit:  { opacity: 0, y: -20 },
};

const flyerVariants = {
  enter: { opacity: 0, x: 60, rotate: 8 },
  center: { opacity: 1, x: 0, rotate: 6 },
  exit:  { opacity: 0, x: -60, rotate: 4 },
};

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % heroEvents.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const event = heroEvents[index];

  return (
    <section className="relative w-full min-h-screen bg-cover bg-center overflow-hidden flex items-center">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/eventspagehero.png"
          alt="Hero Background"
          fill
          className="object-cover"
          priority
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" /> Adjust opacity here (60% dark)
      </div>

      {/* Animated background gradient overlay */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`bg-${event.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }} // Adjusted opacity for gradient overlay
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className={`absolute inset-0 bg-gradient-to-br ${event.heroBg} mix-blend-overlay`}
        />
      </AnimatePresence>

      {/* Swirl background pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
        <svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
          <path d="M-200 450 Q300 -200 700 450 Q1100 1100 1500 450 Q1900 -200 2200 450" stroke="white" strokeWidth="120" fill="none" opacity="0.08"/>
          <path d="M-200 650 Q300 0 700 650 Q1100 1300 1500 650 Q1900 0 2200 650" stroke="white" strokeWidth="80" fill="none" opacity="0.06"/>
          <path d="M-200 250 Q300 -400 700 250 Q1100 900 1500 250 Q1900 -400 2200 250" stroke="white" strokeWidth="60" fill="none" opacity="0.05"/>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-24 md:py-0 grid grid-cols-1 md:grid-cols-2 gap-12 items-center min-h-screen">

        {/* Left: Text */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`text-${event.id}`}
            variants={textVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            {/* Label */}
            <span className="text-white/60 text-sm font-medium tracking-wide uppercase">
              {event.label}
            </span>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              {event.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-col gap-2 text-white/70 text-sm">
              <span className="flex items-center gap-2">
                <FiCalendar size={15} className="text-white/50" />
                {event.date}
              </span>
              <span className="flex items-center gap-2">
                <FiMapPin size={15} className="text-white/50" />
                {event.location}
              </span>
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-4 mt-2">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/join"
                  className="inline-block bg-red-500 hover:bg-red-600 text-white font-semibold px-7 py-3 rounded-xl text-sm transition-colors shadow-lg shadow-red-500/30"
                >
                  Join Event
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/events"
                  className="inline-block bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-sm text-white font-semibold px-7 py-3 rounded-xl text-sm transition-all"
                >
                  Learn More
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Right: Tilted flyer card with image */}
        <div className="flex items-center justify-center md:justify-end">
          {/* Curly arrow pointing at card */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute left-[45%] top-[52%] pointer-events-none hidden md:block"
          >
                 <img src='/images/arrowhome.png' />

          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`flyer-${event.id}`}
              variants={flyerVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="relative group"
              style={{ perspective: "1000px" }}
            >
              {/* Main flyer card with image */}
              <div
                className={`w-64 h-72 md:w-72 md:h-80 rounded-2xl shadow-2xl overflow-hidden relative`}
                style={{ transform: "rotate(6deg)" }}
              >
                <Image
                  src={event.flyerImage}
                  alt="Event Flyer"
                  fill
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                  sizes="(max-width: 768px) 256px, 288px"
                />
                {/* Optional overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
              </div>

              {/* Shadow/depth layer */}
              <div
                className="absolute inset-0 w-64 h-72 md:w-72 md:h-80 rounded-2xl bg-black/20 -z-10"
                style={{ transform: "rotate(6deg) translate(8px, 10px)" }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {heroEvents.map((_, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); }}
            className={`transition-all duration-300 rounded-full ${
              i === index ? "w-6 h-2 bg-white" : "w-2 h-2 bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}