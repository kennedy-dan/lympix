"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FiCalendar, FiMapPin, FiChevronRight, FiBookmark } from "react-icons/fi";
import { FaBookmark } from "react-icons/fa";
import EventDrawer from "../Modal/EventRight";

interface EventTag {
  label: string;
  variant: "default" | "paid";
}

interface Event {
  id: number;
  title: string;
  date: string;
  location: string;
  price: string;
  tags: EventTag[];
  bgColor: string;
  bgImage?: string;
  images: string[];
  about: string;
  activities: string[];
  attending: number;
}

const events: Event[] = [
  {
    id: 1,
    title: "The Gauntlet: Urban Obstacle Challenge",
    date: "March 3, 2026",
    location: "Ikoyi Polo Club, Lagos, Nigeria",
    price: "₦ 12,000",
    tags: [
      { label: "Free Entry", variant: "default" },
      { label: "Early Entry", variant: "default" },
      { label: "Few Slots Left", variant: "default" },
    ],
    bgColor: "from-yellow-200 via-pink-100 to-green-200",
    bgImage: "images/pop1.png",
    images: ["/images/pop1.png", "/images/pop2.png", "/images/pop3.png"],
    about: "Teams of 8 go head-to-head in the ultimate test of strength and strategy. No suits, no slides — just raw team power.",
    activities: ["Tug of War", "Relay Sprint", "Arm Wrestling"],
    attending: 24,
  },
  {
    id: 2,
    title: "The Gauntlet: Urban Obstacle Challenge",
    date: "March 3, 2026",
    location: "Ikoyi Polo Club, Lagos, Nigeria",
    price: "₦ 12,000",
    tags: [
      { label: "Free Entry", variant: "default" },
      { label: "Early Entry", variant: "default" },
      { label: "Few Slots Left", variant: "default" },
    ],
    bgColor: "from-green-400 to-lime-600",
    bgImage: "images/pop2.png",
    images: ["/images/pop2.png", "/images/pop3.png", "/images/pop1.png"],
    about: "Navigate a series of urban obstacles designed to test agility, strength and endurance. Open to all fitness levels.",
    activities: ["Obstacle Course", "Sprint Challenge", "Team Relay"],
    attending: 18,
  },
  {
    id: 3,
    title: "The Gauntlet: Urban Obstacle Challenge",
    date: "March 3, 2026",
    location: "Ikoyi Polo Club, Lagos, Nigeria",
    price: "₦ 12,000",
    tags: [
      { label: "Paid", variant: "paid" },
      { label: "Early Entry", variant: "default" },
      { label: "Slots Left 14", variant: "default" },
    ],
    bgColor: "from-emerald-500 to-green-800",
    bgImage: "images/pop3.png",
    images: ["/images/pop3.png", "/images/pop1.png", "/images/pop2.png"],
    about: "All art materials, networking, drinks, take-home canvas, uno, scrabble, uno flip, oware, table tennis, music & fun, finger food, photoshoot and many more.",
    activities: ["Painting", "Table Tennis", "Music", "Finger Food"],
    attending: 40,
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};



function EventCard({ event, setActiveEvent }: { event: Event; setActiveEvent: (event: Event | null) => void }) {
  const [saved, setSaved] = useState(false);

  return (
    <motion.div
      onClick={() => setActiveEvent(event)}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-shadow duration-300 flex flex-col cursor-pointer"
    >
      {/* Image area */}
      <div className="relative w-full aspect-[4/3] overflow-hidden">
        <img src={event.bgImage} alt={event.title} className="absolute inset-0 w-full h-full object-cover" />

        {/* Bookmark button */}
        <button
          onClick={(e) => { e.stopPropagation(); setSaved((s) => !s); }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-transform"
          aria-label="Save event"
        >
          {saved ? (
            <FaBookmark size={14} className="text-green-600" />
          ) : (
            <FiBookmark size={14} className="text-gray-500" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {event.tags.map((tag) => (
            <span
              key={tag.label}
              className={`text-xs font-medium px-3 py-1 rounded-full border ${
                tag.variant === "paid"
                  ? "border-red-200 text-red-500 bg-red-50"
                  : "border-gray-200 text-gray-500 bg-gray-50"
              }`}
            >
              {tag.label}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="text-gray-900 font-bold text-xl leading-snug">
          {event.title}
        </h3>

        {/* Meta */}
        <div className="flex flex-col gap-2 text-gray-500 text-sm">
          <span className="flex items-center gap-2">
            <FiCalendar size={14} className="text-gray-400 flex-shrink-0" />
            {event.date}
          </span>
          <span className="flex items-center gap-2">
            <FiMapPin size={14} className="text-gray-400 flex-shrink-0" />
            {event.location}
          </span>
        </div>

        {/* Price */}
        <p className="text-gray-900 font-bold text-xl mt-auto pt-1">
          {event.price}
        </p>
      </div>
    </motion.div>
  );
}

export default function PopularEvents() {
  const [activeEvent, setActiveEvent] = useState<Event | null>(null);

  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-extrabold text-gray-900"
          >
            Popular Events
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Link
              href="/events"
              className="flex items-center gap-1 text-gray-500 hover:text-gray-800 text-sm font-medium transition-colors group"
            >
              View All Events
              <FiChevronRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </Link>
          </motion.div>
        </div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {events.map((event) => (
            <EventCard key={event.id} event={event} setActiveEvent={setActiveEvent} />
          ))}
        </motion.div>
      </div>
      {/* Drawer */}
      <AnimatePresence>
        {activeEvent && (
          <EventDrawer event={activeEvent} onClose={() => setActiveEvent(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}