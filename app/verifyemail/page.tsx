"use client";

import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div
      className="min-h-screen flex w-full bg-red-800 justify-between "
      style={{ fontFamily: "'Syne', sans-serif", background: "#F5F2EC" }}
    >
      {/* ── Left Panel ── */}
      <div className="flex-1 flex flex-col px-12 py-10 max-w-2xl">
        {/* Logo */}
        <div className="mb-14">
          <img src="/images/logo.png" alt="Lympics Logo" />
        </div>

        {/* Heading */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <h1
              className="font-black leading-none"
              style={{
                fontSize: "clamp(2.8rem, 5vw, 2rem)",
                color: "#1A1A1A",
                letterSpacing: "0.02em",
              }}
            >
              Verify Your email
            </h1>
          </div>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "#6B6560", maxWidth: "440px" }}
          >
            We’ve sent a verification link to your email ayo*****@email.com,
            click it to activate your account and log in to start
            exploring.{" "}
          </p>
        </div>

        {/* Form */}
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
       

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
              (e.currentTarget as HTMLButtonElement).style.transform =
                "translateY(-1px)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 8px 28px rgba(200,16,46,0.45)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "translateY(0)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 4px 20px rgba(200,16,46,0.35)";
            }}
          >
            Resend Verification Email
          </button>
          <button className="w-full py-4 rounded-xl bg-gray-300 font-black  tracking-widest transition-all duration-200 mt-2" >
            Go to Login
          </button>

     
        </form>
      </div>

      {/* ── Right Panel ── */}
      <div
        className="hidden lg:flex flex-1 max-w-2xl  relative"
        style={{ minHeight: "100vh" }}
      >
        {/* Background image */}
        <div className="">
          <img
            src="/images/loginbg.png"
            alt="Lympics experience"
            className="w-fit h-full object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}
