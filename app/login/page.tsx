"use client";

import { useState } from "react";
import ForgotPasswordModal from "@/components/Modal/ForgotPasswordModal"; // adjust path as needed

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [forgotOpen, setForgotOpen] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen py-8 flex w-full bg-red-800 justify-center " style={{  background: "#F5F2EC" }}>
      {/* ── Left Panel ── */}
      <div className="flex-1 flex flex-col px-12 py-10 max-w-2xl">
        {/* Logo */}
        <div className="mb-14">
          <img src="/images/logo.png" alt="Lympics Logo"  />
        </div>

        {/* Heading */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <h1
              className="font-black leading-none"
              style={{
                fontSize: "2rem",
                color: "#1A1A1A",
                letterSpacing: "0.02em",
              }}
            >
              Welcome To Lympics
            </h1>
            <span style={{ fontSize: "2rem" }}>👋</span>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "#6B6560", maxWidth: "340px" }}>
            Sign in to access your saved events and upcoming experiences.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          {/* Email */}
          <div>
            <label
              className="block text-xs font-semibold mb-1.5 uppercase tracking-widest"
              style={{ color: "#1A1A1A" }}
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all duration-200"
              style={{
                background: "#FFFFFF",
                border: "1.5px solid #E2DDD8",
                color: "#1A1A1A",
                fontFamily: "'Syne', sans-serif",
              }}
              onFocus={(e) => {
                e.target.style.border = "1.5px solid #C8102E";
                e.target.style.boxShadow = "0 0 0 3px rgba(200,16,46,0.08)";
              }}
              onBlur={(e) => {
                e.target.style.border = "1.5px solid #E2DDD8";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                className="block text-xs font-semibold uppercase tracking-widest"
                style={{ color: "#1A1A1A" }}
              >
                Password
              </label>
               <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="text-xs font-semibold transition-colors"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#C8102E",
                  fontFamily: "'Syne', sans-serif",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                  padding: 0,
                }}
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3.5 pr-12 rounded-xl text-sm outline-none transition-all duration-200"
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid #E2DDD8",
                  color: "#1A1A1A",
                  fontFamily: "'Syne', sans-serif",
                }}
                onFocus={(e) => {
                  e.target.style.border = "1.5px solid #C8102E";
                  e.target.style.boxShadow = "0 0 0 3px rgba(200,16,46,0.08)";
                }}
                onBlur={(e) => {
                  e.target.style.border = "1.5px solid #E2DDD8";
                  e.target.style.boxShadow = "none";
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 transition-opacity hover:opacity-70"
                style={{ color: "#9B9491" }}
              >
                {showPassword ? (
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-4 rounded-xl font-black  tracking-widest transition-all duration-200 mt-2"
            style={{
              background: "linear-gradient(135deg, #C8102E 0%, #9B0D24 100%)",
              color: "#FFFFFF",
              fontSize: "1rem",
              letterSpacing: "0.15em",
              boxShadow: "0 4px 20px rgba(200,16,46,0.35)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 28px rgba(200,16,46,0.45)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 20px rgba(200,16,46,0.35)";
            }}
          >
            Login
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 py-1">
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "repeating-linear-gradient(90deg, #D5CFC9 0, #D5CFC9 4px, transparent 4px, transparent 8px)",
              }}
            />
            <span className="text-xs font-medium" style={{ color: "#9B9491" }}>
              or
            </span>
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "repeating-linear-gradient(90deg, #D5CFC9 0, #D5CFC9 4px, transparent 4px, transparent 8px)",
              }}
            />
          </div>

          {/* Google Button */}
          <button
            type="button"
            className="w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-3 transition-all duration-200"
            style={{
              background: "#FFFFFF",
              border: "1.5px solid #E2DDD8",
              color: "#1A1A1A",
              fontFamily: "'Syne', sans-serif",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#F9F7F4";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 2px 12px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#FFFFFF";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </button>

          {/* Register link */}
          <p className="text-center text-sm" style={{ color: "#6B6560" }}>
            Don't have an account?{" "}
            <a
              href="/register"
              className="font-bold transition-colors"
              style={{ color: "#C8102E" }}
              onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "#9B0D24")}
              onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "#C8102E")}
            >
              Register
            </a>
          </p>
        </form>
      </div>

      {/* ── Right Panel ── */}
      <div className="hidden lg:flex flex-1 max-w-2xl  relative" style={{ minHeight: "100vh" }}>
        {/* Background image */}
        <div className="">
          <img
            src="/images/loginbg.png"
            alt="Lympics experience"
            className="w-fit h-full object-cover object-top"
          />
        
     
        </div>

      </div>
      <ForgotPasswordModal open={forgotOpen} onClose={() => setForgotOpen(false)} />

    </div>
  );
}