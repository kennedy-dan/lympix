"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiMaximize2,
  FiCalendar,
  FiMapPin,
  FiBookmark,
  FiEdit2,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

/* ─── Types ────────────────────────────────────────────────── */
interface Event {
  id: number;
  title: string;
  date: string;
  location: string;
  price: string;
  tags: Array<{ label: string; variant?: string }> | string[];
  attending: number;
  images: string[];
  about: string;
  activities: string[];
  mapSrc?: string | null;
}

/* ─── Mock data for similar events ─────────────────────────── */
const MOCK_EVENTS = [
  {
    id: 1,
    title: "Corporate Clash: Tug of War Championship",
    date: "March 3, 2026",
    location: "Ikoyi Polo club, Lagos, Nigeria",
    price: "₦ 12,000",
    tags: ["Free Entry", "Ealy Entry", "Few Slots Left"],
    attending: 24,
    images: ["/images/past1.png", "/images/past2.png", "/images/past3.png"],
    about:
      "Teams of 8 go head-to-head in the ultimate test of strength and strategy. No suits, no slides — just raw team power.",
    activities: ["Tug of War", "Relay Sprint", "Arm Wrestling"],
    mapSrc:
      "https://maps.googleapis.com/maps/api/staticmap?center=6.4281,3.4219&zoom=13&size=600x200&key=DEMO",
  },
  {
    id: 2,
    title: "The Gauntlet: Urban Obstacle Challenge",
    date: "March 3, 2026",
    location: "Ikoyi Polo club, Lagos, Nigeria",
    price: "₦ 12,000",
    tags: ["Free Entry", "Paid", "Few Slots Left"],
    attending: 18,
    images: ["/images/past3.png", "/images/past4.png"],
    about:
      "Navigate a series of urban obstacles designed to test agility, strength and endurance. Open to all fitness levels.",
    activities: ["Obstacle Course", "Sprint Challenge", "Team Relay"],
    mapSrc: null,
  },
];

const SIMILAR_EVENTS = MOCK_EVENTS.slice(0, 2);

/* ─── Tag pill ─────────────────────────────────────────────────── */
function Tag({ label }: { label: string }) {
  const colourMap: Record<string, string> = {
    "Free Entry": "bg-gray-100 text-gray-700",
    "Ealy Entry": "bg-orange-100 text-orange-700",
    "Paid": "bg-blue-100 text-blue-700",
    "Few Slots Left": "bg-red-100 text-red-700",
  };
  const cls = colourMap[label] ?? "bg-gray-100 text-gray-700";
  return (
    <span
      className={`inline-block rounded-full border border-gray-200 px-3 py-0.5 text-xs font-medium ${cls}`}
    >
      {label}
    </span>
  );
}

/* ─── Attendee avatars ─────────────────────────────────────────── */
function Attendees({ count }: { count: number }) {
  const initials = ["S", "CA", "MR"];
  const colours = ["bg-amber-400", "bg-green-500", "bg-purple-500"];
  return (
    <div className="flex items-center gap-2">
      <div className="flex -space-x-2">
        {initials.map((init, i) => (
          <div
            key={i}
            className={`${colours[i]} flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white`}
          >
            {init}
          </div>
        ))}
      </div>
      <span className="text-sm text-gray-500">{count}+ Attending</span>
    </div>
  );
}

/* ─── Image carousel ───────────────────────────────────────────── */
function Carousel({ images = [] }: { images: string[] }) {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  // If no images, show a placeholder
  if (!images || images.length === 0) {
    return (
      <div className="relative w-full overflow-hidden rounded-2xl bg-gray-100" style={{ aspectRatio: "16/9" }}>
        <div className="flex h-full items-center justify-center text-gray-400">
          No images available
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-gray-100" style={{ aspectRatio: "16/9" }}>
      {/* Image */}
      <div
        className="flex h-full transition-transform duration-300 ease-in-out"
        style={{ transform: `translateX(-${idx * 100}%)`, width: `${images.length * 100}%` }}
      >
        {images.map((src, i) => (
          <div key={i} className="relative h-full flex-shrink-0" style={{ width: `${100 / images.length}%` }}>
            <Image src={src} alt={`Event image ${i + 1}`} fill className="object-cover" />
          </div>
        ))}
      </div>

      {/* Prev/Next */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 shadow hover:bg-white"
          >
            <FiChevronLeft size={16} />
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 shadow hover:bg-white"
          >
            <FiChevronRight size={16} />
          </button>
        </>
      )}

      {/* Dots */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`h-1.5 rounded-full transition-all ${i === idx ? "w-5 bg-white" : "w-1.5 bg-white/60"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Similar event card ───────────────────────────────────────── */
function SimilarCard({ event, onOpen }: { event: Event; onOpen: (event: Event) => void }) {
  return (
    <div
      className="min-w-[220px] cursor-pointer rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
      onClick={() => onOpen(event)}
    >
      <div className="relative w-full overflow-hidden rounded-t-2xl bg-gray-100" style={{ aspectRatio: "4/3" }}>
        <Image src={event.images[0]} alt={event.title} fill className="object-cover" />
        <button className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/80">
          <FiBookmark size={12} />
        </button>
      </div>
      <div className="p-3">
        <div className="mb-1 flex flex-wrap gap-1">
          {Array.isArray(event.tags) 
            ? event.tags.slice(0, 2).map((t) => {
                const tagLabel = typeof t === 'string' ? t : t.label;
                return <Tag key={tagLabel} label={tagLabel} />;
              })
            : []
          }
        </div>
        <p className="line-clamp-2 text-sm font-semibold text-gray-900">{event.title}</p>
        <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
          <FiCalendar size={11} />
          <span>{event.date}</span>
        </div>
        <div className="mt-0.5 flex items-center gap-1 text-xs text-gray-500">
          <FiMapPin size={11} />
          <span className="truncate">{event.location}</span>
        </div>
        <p className="mt-1.5 text-sm font-bold text-gray-900">{event.price}</p>
      </div>
    </div>
  );
}

/* ─── The Drawer ───────────────────────────────────────────────── */
export default function EventDrawer({ event, onClose }: { event: Event; onClose: () => void }) {
  const drawerRef = useRef(null);
  const similarScrollRef = useRef<HTMLDivElement>(null);

  // Close on backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Prevent body scroll when open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const scrollSimilar = (dir: number) => {
    if (similarScrollRef.current) {
      similarScrollRef.current.scrollBy({ left: dir * 240, behavior: "smooth" });
    }
  };

  // Helper to get tag labels
  const getTagLabels = () => {
    if (Array.isArray(event.tags)) {
      return event.tags.map(tag => typeof tag === 'string' ? tag : tag.label);
    }
    return [];
  };

  return (
    <AnimatePresence>
      {event && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleBackdropClick}
          />

          {/* Drawer panel */}
          <motion.div
            ref={drawerRef}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-[660px] flex-col bg-white shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <h2 className="text-base font-semibold text-gray-900">Event Details</h2>
              <div className="flex items-center gap-2">
                <button className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100">
                  <FiMaximize2 size={16} />
                </button>
                <button
                  onClick={onClose}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
                >
                  <FiX size={18} />
                </button>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto">
              <div className="px-6 py-5 space-y-6">

                {/* Carousel */}
                <Carousel images={event.images} />

                {/* Tags + action icons */}
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {getTagLabels().map((t) => (
                      <Tag key={t} label={t} />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50">
                      <FiEdit2 size={15} />
                    </button>
                    <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50">
                      <FiBookmark size={15} />
                    </button>
                  </div>
                </div>

                {/* Title */}
                <h1 className="text-2xl font-extrabold leading-tight text-gray-900">
                  {event.title}
                </h1>

                {/* Date & Location */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FiCalendar size={14} className="text-gray-400" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <FiMapPin size={14} className="text-gray-400" />
                    <span>{event.location}</span>
                  </div>
                </div>

                {/* Attendees */}
                <Attendees count={event.attending} />

                {/* Divider */}
                <hr className="border-gray-100" />

                {/* About */}
                <div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900">About This Event</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{event.about}</p>
                </div>

                {/* Games & Activities */}
                {event.activities?.length > 0 && (
                  <div>
                    <h3 className="mb-3 text-xl font-bold text-gray-900">Games & Activities</h3>
                    <div className="flex flex-wrap gap-2">
                      {event.activities.map((a) => (
                        <span
                          key={a}
                          className="rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5 text-sm font-medium text-gray-700"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Location section */}
                <div>
                  <h3 className="mb-3 text-xl font-bold text-gray-900">Location</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                    <FiMapPin size={14} className="text-gray-400" />
                    <span>{event.location}</span>
                  </div>
                  {/* Map placeholder */}
                  <div className="w-full overflow-hidden rounded-2xl bg-gray-100" style={{ height: 180 }}>
                    <iframe
                      title="map"
                      className="h-full w-full"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFMBWY&q=${encodeURIComponent(event.location)}`}
                    />
                  </div>
                </div>

                {/* Similar Events */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900">Similar Events</h3>
                    <div className="flex gap-2">
                      <button
                        onClick={() => scrollSimilar(-1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-500 hover:bg-gray-50"
                      >
                        <FiChevronLeft size={14} />
                      </button>
                      <button
                        onClick={() => scrollSimilar(1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-500 hover:bg-gray-50"
                      >
                        <FiChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                  <div
                    ref={similarScrollRef}
                    className="flex gap-4 overflow-x-auto pb-2"
                    style={{ scrollbarWidth: "none" }}
                  >
                    {SIMILAR_EVENTS.map((ev) => (
                      <SimilarCard key={ev.id} event={ev} onOpen={() => {}} />
                    ))}
                  </div>
                </div>

                {/* Bottom padding */}
                <div className="h-6" />
              </div>
            </div>

            {/* CTA footer */}
            <div className="border-t border-gray-100 px-6 py-4 flex items-center justify-between bg-white">
              <div>
                <p className="text-xs text-gray-500">Price</p>
                <p className="text-lg font-extrabold text-gray-900">{event.price}</p>
              </div>
              <button className="rounded-xl bg-gray-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-gray-700 transition-colors">
                Register Now
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}