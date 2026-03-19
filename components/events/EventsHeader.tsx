"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiCheck } from "react-icons/fi";

interface DropdownProps {
  label: string;
  options: string[];
  selected: string;
  onSelect: (val: string) => void;
  dark?: boolean;
}

function Dropdown({ label, options, selected, onSelect, dark }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const displayLabel = selected !== options[0] ? selected : label;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 border ${
          dark
            ? "bg-gray-900 text-white border-gray-900 hover:bg-gray-800"
            : "bg-white text-gray-800 border-gray-300 hover:border-gray-400"
        }`}
      >
        {displayLabel}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <FiChevronDown size={15} />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden py-1"
          >
            {options.map((opt) => (
              <li key={opt}>
                <button
                  onClick={() => { onSelect(opt); setOpen(false); }}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  {opt}
                  {selected === opt && <FiCheck size={14} className="text-green-600" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

const eventTypeOptions = ["All Events", "Free Entry", "Paid", "Early Entry", "Few Slots Left"];
const dateOptions = ["Date", "Newest First", "Oldest First", "This Week", "This Month", "Upcoming"];

interface EventsHeaderProps {
  onFilterChange?: (type: string, date: string) => void;
}

export default function EventsHeader({ onFilterChange }: EventsHeaderProps) {
  const [selectedType, setSelectedType] = useState("All Events");
  const [selectedDate, setSelectedDate] = useState("Date");

  const handleTypeChange = (val: string) => {
    setSelectedType(val);
    onFilterChange?.(val, selectedDate);
  };

  const handleDateChange = (val: string) => {
    setSelectedDate(val);
    onFilterChange?.(selectedType, val);
  };

  return (
    <div className="w-full bg-white px-6 py-6 border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.h1
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-2xl md:text-3xl font-extrabold text-gray-900"
        >
          Events
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
          className="flex items-center gap-3"
        >
          <Dropdown
            label="All Events"
            options={eventTypeOptions}
            selected={selectedType}
            onSelect={handleTypeChange}
            dark
          />
          <Dropdown
            label="Date"
            options={dateOptions}
            selected={selectedDate}
            onSelect={handleDateChange}
          />
        </motion.div>
      </div>
    </div>
  );
}
