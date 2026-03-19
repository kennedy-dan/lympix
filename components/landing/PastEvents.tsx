"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiChevronRight } from "react-icons/fi";
import Image from "next/image";

const photos = [
  { id: 1, rotate: -2.5, colSpan: false, tall: false, img: '/images/past1.png', alt: 'Past event 1' },
  { id: 2, rotate: 1.5,  colSpan: false, tall: false, img: '/images/past2.png', alt: 'Past event 2' },
  { id: 3, rotate: -1,   colSpan: false, tall: false, img: '/images/past3.png', alt: 'Past event 3' },
  { id: 4, rotate: 2,    colSpan: false, tall: false, img: '/images/past4.png', alt: 'Past event 4' },
  { id: 5, rotate: -1.5, colSpan: true,  tall: false, img: '/images/past5.png', alt: 'Past event 5' },
  { id: 6, rotate: 1,    colSpan: false, tall: true,  img: '/images/past6.png', alt: 'Past event 6' },
  { id: 7, rotate: -2,   colSpan: false, tall: true,  img: '/images/past7.png', alt: 'Past event 7' },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 16 },
  show:   { opacity: 1, scale: 1,    y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function PastEvents() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <motion.h2
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-extrabold text-gray-900"
          >
            Past Events
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Link
              href="/events/past"
              className="flex items-center gap-1 text-gray-500 hover:text-gray-800 text-sm font-medium transition-colors group"
            >
              View All Events
              <FiChevronRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </motion.div>
        </div>

        {/* Masonry-style grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-3 gap-4"
        >
          {/* Row 1: 3 equal columns */}
          {[photos[0], photos[1], photos[2]].map((photo) => (
            <motion.div
              key={photo.id}
              variants={itemVariants}
                initial={{ rotate: photo.rotate }}  // ← add this

              whileHover={{ scale: 1.03, rotate: 0, transition: { duration: 0.2 } }}
              className="relative overflow-hidden rounded-xl shadow-md cursor-pointer group"
              style={{
                transform: `rotate(${photo.rotate}deg)`,
                aspectRatio: "1 / 1",
              }}
            >
              <Image
                src={photo.img}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                sizes="(max-width: 768px) 33vw, 25vw"
              />
            </motion.div>
          ))}

          {/* Row 2: small left + wide right (spans 2 cols) */}
          <motion.div
            key={photos[3].id}
            variants={itemVariants}
              initial={{ rotate: photos[3].rotate }}  // ← add this
            whileHover={{ scale: 1.03, rotate: 0, transition: { duration: 0.2 } }}
            
            className="relative overflow-hidden rounded-xl shadow-md cursor-pointer group"
            style={{
              transform: `rotate(${photos[3].rotate}deg)`,
              aspectRatio: "1 / 1",
            }}
          >
            <Image
              src={photos[3].img}
              alt={photos[3].alt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              sizes="(max-width: 768px) 33vw, 25vw"
            />
          </motion.div>

          <motion.div
            key={photos[4].id}
            variants={itemVariants}
            initial={{ rotate: photos[4].rotate }}  // ← add this
            whileHover={{ scale: 1.02, rotate: 0, transition: { duration: 0.2 } }}
            className="relative col-span-2 overflow-hidden rounded-xl shadow-md cursor-pointer group"
            style={{
              transform: `rotate(${photos[4].rotate}deg)`,
              aspectRatio: "2 / 1",
            }}
          >
            <Image
              src={photos[4].img}
              alt={photos[4].alt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              sizes="(max-width: 768px) 66vw, 50vw"
            />
          </motion.div>

          {/* Row 3: wide left (spans 2 cols) + small right */}
          <motion.div
            key={photos[5].id}
            variants={itemVariants}
            whileHover={{ scale: 1.02, rotate: 0, transition: { duration: 0.2 } }}
            className="relative col-span-2 overflow-hidden rounded-xl shadow-md cursor-pointer group"
            style={{
              transform: `rotate(${photos[5].rotate}deg)`,
              aspectRatio: "2 / 1.1",
            }}
          >
            <Image
              src={photos[5].img}
              alt={photos[5].alt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              sizes="(max-width: 768px) 66vw, 50vw"
            />
          </motion.div>

          <motion.div
            key={photos[6].id}
            variants={itemVariants}
            whileHover={{ scale: 1.03, rotate: 0, transition: { duration: 0.2 } }}
            className="relative overflow-hidden rounded-xl shadow-md cursor-pointer group"
            style={{
              transform: `rotate(${photos[6].rotate}deg)`,
              aspectRatio: "1 / 1.1",
            }}
          >
            <Image
              src={photos[6].img}
              alt={photos[6].alt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              sizes="(max-width: 768px) 33vw, 25vw"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}