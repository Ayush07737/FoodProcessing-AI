"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "var(--background)" }}
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
        style={{
          width: "800px",
          height: "500px",
          background: "radial-gradient(ellipse, var(--primary-glow) 0%, transparent 70%)",
          opacity: 0.7,
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-5 py-24 text-center sm:px-8 sm:py-32 lg:py-40">
        {/* Badge */}
        <div
          className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
          style={{
            background: "var(--primary-glow)",
            color: "var(--primary)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: "var(--primary)", animation: "pulse-glow 2s ease-in-out infinite" }}
          />
          AI-Powered D2C Engine
        </div>

        <h1
          className="animate-fade-up text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          style={{
            fontFamily: "var(--font-display, 'Outfit', sans-serif)",
            color: "var(--text-primary)",
            maxWidth: "720px",
            animationDelay: "80ms",
          }}
        >
          Transform Rural Goods into{" "}
          <span className="gradient-text">Digital Commerce</span>
        </h1>

        <p
          className="animate-fade-up mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
          style={{ color: "var(--text-secondary)", animationDelay: "160ms" }}
        >
          Automate product listings, marketing content, and waste reduction for
          Himalayan food processing — powered by AI.
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row"
          style={{ animationDelay: "240ms" }}
        >
          <Link
            href="/dashboard"
            className="rounded-full px-7 py-3 text-sm font-semibold no-underline transition-all duration-200"
            style={{
              background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
              color: "var(--text-inverse)",
              boxShadow: "var(--shadow-md)",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "var(--shadow-lg)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "var(--shadow-md)";
            }}
          >
            Open Dashboard →
          </Link>
          <Link
            href="/about"
            className="rounded-full px-7 py-3 text-sm font-semibold no-underline transition-all duration-200"
            style={{
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
              background: "var(--surface-elevated)",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = "var(--primary)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
