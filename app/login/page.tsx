"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <>
      <Navbar />
      <main
        className="flex flex-1 items-center justify-center px-5 py-16 sm:px-8"
        style={{ background: "var(--background)" }}
      >
        {/* Ambient glow */}
        <div
          className="pointer-events-none fixed inset-0"
          style={{
            background: "radial-gradient(ellipse at 50% 30%, var(--primary-glow) 0%, transparent 55%)",
            opacity: 0.5,
          }}
        />

        <div
          className="animate-fade-up relative w-full max-w-md rounded-3xl p-8 sm:p-10"
          style={{
            background: "var(--surface-elevated)",
            border: "1px solid var(--border-subtle)",
            boxShadow: "var(--shadow-lg)",
          }}
        >
          {/* Logo */}
          <div className="mb-8 flex flex-col items-center gap-3">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-extrabold"
              style={{
                background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
                color: "var(--text-inverse)",
                fontFamily: "var(--font-display, 'Outfit', sans-serif)",
              }}
            >
              H
            </div>
            <h1
              className="text-2xl font-bold"
              style={{ fontFamily: "var(--font-display, 'Outfit', sans-serif)", color: "var(--text-primary)" }}
            >
              {isSignUp ? "Create Account" : "Welcome Back"}
            </h1>
            <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
              {isSignUp ? "Start your D2C journey today" : "Sign in to your HimShakti dashboard"}
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-4"
          >
            {isSignUp && (
              <div className="animate-slide-down flex flex-col gap-1.5">
                <label className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200"
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    color: "var(--text-primary)",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                />
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  color: "var(--text-primary)",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  color: "var(--text-primary)",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
              />
            </div>

            {!isSignUp && (
              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-xs font-medium"
                  style={{ color: "var(--primary)", background: "none", border: "none", cursor: "pointer" }}
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="mt-2 w-full rounded-xl py-3 text-sm font-semibold transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
                color: "var(--text-inverse)",
                border: "none",
                cursor: "pointer",
                boxShadow: "var(--shadow-md)",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow = "var(--shadow-lg)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "var(--shadow-md)";
              }}
            >
              {isSignUp ? "Create Account" : "Sign In"}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1" style={{ background: "var(--border)" }} />
            <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>or</span>
            <div className="h-px flex-1" style={{ background: "var(--border)" }} />
          </div>

          {/* OAuth placeholder */}
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium transition-all duration-200"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
              cursor: "pointer",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = "var(--primary)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </button>

          {/* Toggle */}
          <p className="mt-6 text-center text-sm" style={{ color: "var(--text-tertiary)" }}>
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="font-semibold"
              style={{ color: "var(--primary)", background: "none", border: "none", cursor: "pointer" }}
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>

          {/* Back home */}
          <div className="mt-4 text-center">
            <Link
              href="/"
              className="text-xs no-underline transition-colors"
              style={{ color: "var(--text-tertiary)" }}
              onMouseOver={(e) => (e.currentTarget.style.color = "var(--primary)")}
              onMouseOut={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
