"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCalendar, FiMapPin, FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface Event {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
  price: string;
  tags: string[];
  image: string;
}

const events: Event[] = [
  {
    id: 1,
    title: "The Gauntlet: Urban Obstacle Challenge",
    date: "March 3, 2026",
    location: "Ikoyi Polo Club, Lagos, Nigeria",
    description:
      "Teams of 8 go head-to-head in the ultimate test of strength and strategy. No suits, no slides — just raw team power.",
    price: "₦ 12,000",
    tags: ["Free Entry", "Early Entry", "Few Slots Left"],
    image: "images/event-1.png",
  },
  {
    id: 2,
    title: "The Sprint: Corporate Relay Race",
    date: "April 18, 2026",
    location: "Tafawa Balewa Square, Lagos, Nigeria",
    description:
      "Four legs, one team, zero excuses. The relay that separates the bold from the brilliant.",
    price: "₦ 8,500",
    tags: ["Early Entry", "Open Registration"],
    image: "images/event-1.png",
  },
  {
    id: 3,
    title: "The Arena: Strategy & Wits Tournament",
    date: "May 10, 2026",
    location: "Eko Hotel & Suites, Lagos, Nigeria",
    description:
      "Think fast, move faster. A high-stakes tournament for the sharpest minds in the room.",
    price: "₦ 15,000",
    tags: ["VIP Access", "Limited Slots"],
    image: "images/event-1.png",
  },
];

export default function UpcomingEvents() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i === 0 ? events.length - 1 : i - 1));
  };

  const next = () => {
    setDirection(1);
    setIndex((i) => (i === events.length - 1 ? 0 : i + 1));
  };

  const event = events[index];

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <section className="relative py-16 px-6 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: `url("images/upcoming-bg.png")`,
        }}
      />

      {/* Optional dark overlay */}
      <div className="absolute inset-0 bg-[#2d4a1e]/70" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-white"
          >
            Upcoming Events
          </motion.h2>

          <div className="flex gap-3">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full bg-black/40 border border-white/20 flex items-center justify-center text-white hover:bg-black/60 transition-all"
            >
              <FiChevronLeft size={20} />
            </button>

            <button
              onClick={next}
              className="w-11 h-11 rounded-full bg-black/40 border border-white/20 flex items-center justify-center text-white hover:bg-black/60 transition-all"
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Event Card */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={event.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="relative bg-[#1e3010]/80 backdrop-blur-sm rounded-2xl border border-white/10 p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start overflow-hidden"
            >
              {/* Card Background Image with 4% opacity */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-[0.04]"
                style={{
                  backgroundImage: `url("images/upcoming-bg.png")`,
                }}
              />
              
              {/* Event Image */}
              <div className="relative z-10 w-full md:w-64 h-56 md:h-64 rounded-xl overflow-hidden flex-shrink-0 bg-black/40">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Event Details */}
              <div className="relative z-10 flex-1 flex flex-col justify-between gap-4">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-black/30 border border-white/20 text-white/80 text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    {event.title}
                  </h3>

                  <div className="flex flex-wrap gap-5 text-white/70 text-sm mb-4">
                    <span className="flex items-center gap-2">
                      <FiCalendar size={15} />
                      {event.date}
                    </span>

                    <span className="flex items-center gap-2">
                      <FiMapPin size={15} />
                      {event.location}
                    </span>
                  </div>

                  <p className="text-white/70 text-base leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <span className="text-2xl font-bold text-white">
                    {event.price}
                  </span>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="bg-red-500 hover:bg-red-600 text-white font-semibold px-7 py-3 rounded-xl transition-colors duration-200 shadow-lg shadow-red-500/20"
                  >
                    Join Event
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {events.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              className={`transition-all duration-300 rounded-full ${
                i === index ? "w-6 h-2 bg-white" : "w-2 h-2 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}