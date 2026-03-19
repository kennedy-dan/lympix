"use client";

import { useState } from "react";
import { Modal } from "antd";

interface ForgotPasswordModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ForgotPasswordModal({ open, onClose }: ForgotPasswordModalProps) {
  const [step, setStep] = useState<"reset" | "sent">("reset");
  const [email, setEmail] = useState("");

  const handleSend = () => {
    if (!email) return;
    setStep("sent");
  };

  const handleClose = () => {
    onClose();
    // reset state after modal animation finishes
    setTimeout(() => {
      setStep("reset");
      setEmail("");
    }, 300);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Syne:wght@400;500;600;700;800&display=swap');

        .lympics-modal .ant-modal-content {
          border-radius: 20px !important;
          padding: 0 !important;
          overflow: hidden;
          box-shadow: 0 24px 60px rgba(0,0,0,0.18) !important;
        }

        .lympics-modal .ant-modal-body {
          padding: 0 !important;
        }

        .lympics-modal .ant-modal-close {
          top: 18px !important;
          right: 18px !important;
          width: 36px !important;
          height: 36px !important;
          border-radius: 50% !important;
          background: #F5F2EC !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          transition: background 0.2s !important;
        }

        .lympics-modal .ant-modal-close:hover {
          background: #EAE6E0 !important;
        }

        .lympics-modal .ant-modal-close .ant-modal-close-x {
          font-size: 14px !important;
          color: #1A1A1A !important;
          line-height: 1 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }

        .lympics-input {
          width: 100%;
          padding: 14px 16px;
          border-radius: 14px;
          border: 1.5px solid #E2DDD8;
          background: #FAFAF8;
          font-family: 'Syne', sans-serif;
          font-size: 14px;
          color: #1A1A1A;
          outline: none;
          transition: border 0.2s, box-shadow 0.2s;
        }

        .lympics-input:focus {
          border-color: #C8102E;
          box-shadow: 0 0 0 3px rgba(200,16,46,0.08);
        }

        .lympics-input::placeholder {
          color: #B0AAA5;
        }

        .lympics-btn-primary {
          width: 100%;
          padding: 15px;
          border-radius: 14px;
          border: none;
          cursor: pointer;
          font-size: 1rem;
          letter-spacing: 0.12em;
          color: #FFFFFF;
          background: linear-gradient(135deg, #C8102E 0%, #9B0D24 100%);
          box-shadow: 0 4px 18px rgba(200,16,46,0.32);
          transition: transform 0.18s, box-shadow 0.18s;
        }

        .lympics-btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 26px rgba(200,16,46,0.42);
        }

        .lympics-btn-primary:active {
          transform: translateY(0);
        }

        /* Checkmark SVG paint stroke animation */
        @keyframes strokeDraw {
          from { stroke-dashoffset: 120; }
          to   { stroke-dashoffset: 0; }
        }

        @keyframes blobScale {
          from { transform: scale(0.6); opacity: 0; }
          to   { transform: scale(1);   opacity: 1; }
        }

        .success-blob {
          animation: blobScale 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards;
        }

        .success-check {
          stroke-dasharray: 120;
          stroke-dashoffset: 120;
          animation: strokeDraw 0.5s ease 0.3s forwards;
        }
      `}</style>

      <Modal
        open={open}
        onCancel={handleClose}
        footer={null}
        centered
        width={560}
        className="lympics-modal"
        destroyOnClose={false}
      >
        {step === "reset" ? (
          /* ── Step 1: Reset form ── */
          <div
            style={{
              fontFamily: "'Syne', sans-serif",
              padding: "52px 40px 44px",
              textAlign: "center",
            }}
          >
        

            <h2
              style={{
                fontSize: "2rem",
                letterSpacing: "0.04em",
                color: "#1A1A1A",
                margin: "0 0 10px",
              }}
            >
              Reset Your Password
            </h2>
            <p
              style={{
                fontSize: "13.5px",
                color: "#6B6560",
                lineHeight: 1.65,
                margin: "0 0 28px",
                maxWidth: "300px",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              Enter your email and we'll send you a link to reset your password.
            </p>

            <div style={{ marginBottom: "16px", textAlign: "left" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: "#1A1A1A",
                  marginBottom: "8px",
                }}
              >
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="lympics-input"
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
            </div>

            <button className="lympics-btn-primary" onClick={handleSend}>
              Send Reset Link
            </button>
          </div>
        ) : (
          /* ── Step 2: Inbox confirmation ── */
          <div
            style={{
              fontFamily: "'Syne', sans-serif",
              padding: "52px 40px 44px",
              textAlign: "center",
            }}
          >
            {/* Animated checkmark blob */}
            <div className="flex justify-center" style={{ marginBottom: "28px" }}>
          <img src={'/images/resendsuccess.png'} />
            </div>

            <h2
              style={{
                // fontFamily: "'Bebas Neue', cursive",
                fontSize: "2rem",
                letterSpacing: "0.04em",
                color: "#1A1A1A",
                margin: "0 0 12px",
              }}
            >
              Check Your Inbox
            </h2>
            <p
              style={{
                fontSize: "13.5px",
                color: "#6B6560",
                lineHeight: 1.65,
                margin: "0 0 28px",
              }}
            >
              We've sent a password reset link to{" "}
              <span style={{ color: "#1A1A1A", fontWeight: 700 }}>{email}</span>
              <br />
              Follow the link to create a new password.
            </p>

            <button className="lympics-btn-primary" onClick={handleClose} style={{ marginBottom: "16px" }}>
              Back to Login
            </button>

            <p style={{ fontSize: "13px", color: "#9B9491" }}>
              Didn't receive it? Check your spam folder or{" "}
              <button
                onClick={() => setStep("reset")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#C8102E",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                  padding: 0,
                }}
              >
                Resend
              </button>
              .
            </p>
          </div>
        )}
      </Modal>
    </>
  );
}
