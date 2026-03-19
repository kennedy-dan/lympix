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
  bgColor: string;
  image: string;
}

const events: Event[] = [
  {
    id: 1,
    title: "The Gauntlet: Urban Obstacle Challenge",
    date: "March 3, 2026",
    location: "Ikoyi Polo club, Lagos , Nigeria",
    description:
      "Teams of 8 go head-to-head in the ultimate test of strength and strategy. No suits, no slides — just raw team power.",
    price: "₦ 12,000",
    tags: ["Free Entry", "Early Entry", "Few Slots Left"],
    bgColor: "from-[#2d5a1e] to-[#1a3a10]",
    image: "images/event-1.png",
  }
 
];

const variants = {
  enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
};

export default function JoinEvents() {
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

  return (
    <section
      className="relative bg-white py-16 px-6 overflow-hidden"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 5 Q70 20 70 40 Q70 60 40 75 Q10 60 10 40 Q10 20 40 5Z' fill='none' stroke='%23ffffff06' stroke-width='1'/%3E%3C/svg%3E")`,
      }}
    >
      <div className="max-w-7xl mx-auto">
      

  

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
              className="relative bg-[#481D0A]/80 backdrop-blur-sm rounded-2xl border border-white/10 p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start overflow-hidden"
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
      </div>
    </section>
  );
}
