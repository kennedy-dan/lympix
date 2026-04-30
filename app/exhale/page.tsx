"use client";

import Layout from "@/components/Layout";
import { useState, useEffect } from "react";

/* ─────────────────────────────────────────
   CHECKOUT MODAL
───────────────────────────────────────── */
function CheckoutModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    organization: "",
  });

  const handleBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
      onClick={handleBackdrop}
    >
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-8 py-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Checkout</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 p-1 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="px-8 py-6 space-y-5">
          <h3 className="text-lg font-bold text-gray-900">
            Billing Information
          </h3>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter your first name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <div className="flex rounded-xl border border-gray-200 bg-gray-50 overflow-hidden focus-within:ring-2 focus-within:ring-red-500/30 focus-within:border-red-400 transition-all">
              <div className="flex items-center gap-1.5 px-4 py-3 border-r border-gray-200 bg-gray-100 text-sm font-medium text-gray-700 cursor-pointer select-none whitespace-nowrap">
                +234
                <svg
                  className="w-3.5 h-3.5 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
              <input
                type="tel"
                placeholder="0000000000"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="flex-1 px-4 py-3 bg-transparent text-gray-900 placeholder-gray-400 text-sm focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Enter your email address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">
              Organization name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter organization name"
              value={form.organization}
              onChange={(e) =>
                setForm({ ...form, organization: e.target.value })
              }
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 px-8 py-5 border-t border-gray-100">
          <button
            onClick={onClose}
            className="px-8 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Cancel
          </button>
          <button
            onClick={() => console.log("Reserve:", form)}
            className="px-8 py-3 rounded-xl bg-[#e63232] hover:bg-[#cc2020] text-white font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-red-900/20"
          >
            Reserve
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   EVENT DETAILS MODAL
   mode: "fullscreen" | "panel"
───────────────────────────────────────── */
function EventDetailsModal({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<"fullscreen" | "panel">("fullscreen");
  const [quantity, setQuantity] = useState(0);
  const [activeTab, setActiveTab] = useState("Free Entry");
  const tabs = ["Free Entry", "Ealy Entry", "Few Slots Left"];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  const isFullscreen = mode === "fullscreen";

  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ${
        isFullscreen
          ? "bg-black/50 backdrop-blur-sm flex items-center justify-center"
          : "bg-black/30 flex items-stretch justify-end"
      }`}
      onClick={handleBackdrop}
    >
      <div
        className={`bg-white flex flex-col overflow-hidden transition-all duration-500 ease-in-out ${
          isFullscreen
            ? "w-full h-full rounded-none"
            : "w-[42%] max-w-xl h-full rounded-l-3xl shadow-2xl"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 flex-shrink-0">
          <h2 className="text-lg font-bold text-gray-900">Event Details</h2>
          <div className="flex items-center gap-2">
            {/* Toggle mode icon */}
            <button
              onClick={() => setMode(isFullscreen ? "panel" : "fullscreen")}
              title={
                isFullscreen ? "Collapse to panel" : "Expand to fullscreen"
              }
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition-all"
            >
              {isFullscreen ? (
                /* Collapse-to-right icon */
                <svg
                  className="w-4.5 h-4.5"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="2" y="3" width="16" height="14" rx="2" />
                  <line x1="12" y1="3" x2="12" y2="17" />
                  <polyline points="9,7 13,10 9,13" />
                </svg>
              ) : (
                /* Expand-to-fullscreen icon */
                <svg
                  className="w-4.5 h-4.5"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="2" y="3" width="16" height="14" rx="2" />
                  <line x1="12" y1="3" x2="12" y2="17" />
                  <polyline points="13,7 9,10 13,13" />
                </svg>
              )}
            </button>
            {/* Close icon */}
            <button
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition-all"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto">
          {/* Hero image / carousel area */}
       <div  className="justify-center flex">
        <img src='/images/exhaledetail.png' />
       </div>

          {/* Content below image */}
          <div className="px-6 py-5">
            {/* Tabs + action icons */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex gap-2 flex-wrap">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all ${
                      activeTab === tab
                        ? "bg-blue-50 border-blue-200 text-blue-700"
                        : "bg-white border-gray-200 text-gray-500 hover:border-gray-300"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button className="w-9 h-9 rounded-full border border-gray-200 hover:bg-gray-100 flex items-center justify-center text-gray-500 transition-all">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                    />
                  </svg>
                </button>
                <button className="w-9 h-9 rounded-full border border-gray-200 hover:bg-gray-100 flex items-center justify-center text-gray-500 transition-all">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Title & date */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <h1
                  className="text-3xl font-black text-gray-900 mb-2"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  The Exhale by Lympics]
                </h1>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <rect
                      x="3"
                      y="4"
                      width="18"
                      height="18"
                      rx="2"
                      strokeWidth="1.8"
                    />
                    <line x1="16" y1="2" x2="16" y2="6" strokeWidth="1.8" />
                    <line x1="8" y1="2" x2="8" y2="6" strokeWidth="1.8" />
                    <line x1="3" y1="10" x2="21" y2="10" strokeWidth="1.8" />
                  </svg>
                  <span>May 1, 2026.</span>
                </div>
              </div>

              {/* Quantity + price */}
              <div className="bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 flex items-center gap-4 flex-shrink-0">
                <span className="text-xl font-black text-gray-900">Free</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(0, quantity - 1))}
                    className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-gray-600 font-bold transition-all"
                  >
                    <svg
                      className="w-3 h-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M20 12H4"
                      />
                    </svg>
                  </button>
                  <span className="text-lg font-bold text-gray-900 w-5 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-full bg-[#e63232] hover:bg-[#cc2020] flex items-center justify-center text-white font-bold transition-all"
                  >
                    <svg
                      className="w-3 h-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              
            </div>
            {/* About This Event */}
<div className="px-6 pb-5 border-t border-gray-100 pt-5">
  <h2 className="text-lg font-bold text-gray-900 mb-3">About This Event</h2>
  <p className="text-sm text-gray-600 md:w-[50%] leading-relaxed">
    A one-day off-site wellness experience for employees, hosted by Lympics and a licensed
    therapist. The event blends mental health education, guided group sessions, light physical
    wellness activity, and community; positioned as a benefit employers offer their teams —
    not a &ldquo;therapy session.&rdquo;
  </p>
</div>

{/* Games & Activities */}
<div className="px-6 pb-5 border-t border-gray-100 pt-5">
  <h2 className="text-lg font-bold text-gray-900 mb-3">Games &amp; Activities</h2>
  <div className="flex flex-wrap gap-2">
    {["Therapist", "Journaling", "Networking", "Breathe work"].map((tag) => (
      <span
        key={tag}
        className="text-xs font-medium px-4 py-2 rounded-full border border-gray-200 text-gray-600 bg-white"
      >
        {tag}
      </span>
    ))}
  </div>
</div>

{/* Location */}
<div className="px-6 pb-8 border-t border-gray-100 pt-5">
  <h2 className="text-lg font-bold text-gray-900 mb-3">Location</h2>
  <div className="flex items-center gap-2 text-sm text-gray-600">
    <svg className="w-4 h-4 flex-shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" strokeWidth="1.8" />
      <circle cx="12" cy="9" r="2.5" strokeWidth="1.8" />
    </svg>
    <span>Ikoyi Polo Club, Lagos, Nigeria</span>
  </div>
</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────── */
export default function ExhalePage() {
  const [mounted, setMounted] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const anyOpen = showCheckout || showDetails;
    document.body.style.overflow = anyOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showCheckout, showDetails]);

  return (
    <Layout>
      <main className="relative h-screen w-full overflow-hidden bg-[#0e1a0e] font-sans">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/images/exhale.png')`,
            filter: "brightness(0.35) saturate(0.7)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1a0a]/80 via-[#152015]/60 to-[#0e1a0e]/90" />

        {/* Hero Content */}
        <div className="relative z-10 flex items-center min-h-[calc(100vh-80px)] px-8 md:px-16 lg:px-24">
          <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between w-full gap-12 lg:gap-8 py-12">
            {/* Left */}
            <div
              className={`flex flex-col max-w-xl transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
            >
              <div className="mb-5">
                <span className="inline-block bg-white/10 border border-white/20 backdrop-blur-sm text-white/80 text-xs font-medium px-4 py-1.5 rounded-full tracking-wide">
                  Upcoming Events
                </span>
              </div>

              <h1
                className="text-5xl md:text-4xl font-extrabold text-white leading-tight mb-4"
                style={{ fontFamily: "'Sora', 'DM Sans', sans-serif" }}
              >
                The Exhale by Lympics
              </h1>

              <p className="text-white/70 text-base leading-relaxed mb-8 max-w-md">
                It&apos;s a 3-hour off-site wellness experience for your team —
                guided by a licensed therapist, designed by Lympix. A gift that
                outlasts the public holiday.
              </p>

              <div className="flex flex-col gap-3 mb-10">
                <div className="flex items-center gap-3 text-white/80 text-sm">
                  <svg
                    className="w-5 h-5 text-white/50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <rect
                      x="3"
                      y="4"
                      width="18"
                      height="18"
                      rx="2"
                      strokeWidth="1.8"
                    />
                    <line x1="16" y1="2" x2="16" y2="6" strokeWidth="1.8" />
                    <line x1="8" y1="2" x2="8" y2="6" strokeWidth="1.8" />
                    <line x1="3" y1="10" x2="21" y2="10" strokeWidth="1.8" />
                  </svg>
                  <span>May 1, 2026</span>
                </div>
                <div className="flex items-center gap-3 text-white/80 text-sm">
                  <svg
                    className="w-5 h-5 text-white/50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                      strokeWidth="1.8"
                    />
                    <circle cx="12" cy="9" r="2.5" strokeWidth="1.8" />
                  </svg>
                  <span>Ikeja GRA, Lagos. Nigeria</span>
                </div>
                <div className="flex items-center gap-3 text-white text-sm font-bold">
                  <svg
                    className="w-5 h-5 text-white/50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M7 7h10M7 12h10M7 17h10"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z"
                      strokeWidth="1.8"
                    />
                  </svg>
                  <span>Free</span>
                </div>
              </div>

              <div className="flex items-center gap-4 relative">
                <button
                  onClick={() => setShowDetails(true)}
                  className="border border-white/30 hover:border-white/60 text-white font-semibold text-sm px-6 py-3 rounded-xl backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  View Details
                </button>
                <button
                  onClick={() => setShowCheckout(true)}
                  className="bg-[#e63232] hover:bg-[#cc2020] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-red-900/30"
                >
                  Reserve team Slot
                </button>
              </div>
            </div>
            <div className="absolute left-[54%] -translate-x-1/2 bottom-[15%]  pointer-events-none">
              <img src="/images/exhalearrow.svg" />
            </div>

            {/* Right — Event card */}
            <div className="relative ">
              <img src="/images/exhale.png" alt="Exhale" />
            </div>
          </div>
        </div>

        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Sora:wght@400;600;700;800&display=swap');
        `}</style>
      </main>

      {showDetails && (
        <EventDetailsModal onClose={() => setShowDetails(false)} />
      )}
      {showCheckout && <CheckoutModal onClose={() => setShowCheckout(false)} />}
    </Layout>
  );
}
