"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/about", label: "About" },
  { href: "/login", label: "Login" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="glass sticky top-0 z-50"
      style={{ borderBottom: "1px solid var(--border-subtle)" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-2.5 no-underline">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl text-lg"
            style={{
              background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
              color: "var(--text-inverse)",
              fontWeight: 800,
              fontFamily: "var(--font-display, 'Outfit', sans-serif)",
            }}
          >
            H
          </span>
          <span
            className="text-lg font-bold tracking-tight hidden sm:inline"
            style={{ color: "var(--text-primary)", fontFamily: "var(--font-display, 'Outfit', sans-serif)" }}
          >
            HimShakti
          </span>
        </Link>

        {/* ── Desktop links ── */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-4 py-2 text-sm font-medium no-underline transition-colors duration-200"
              style={{ color: "var(--text-secondary)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--primary-glow)";
                e.currentTarget.style.color = "var(--primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--text-secondary)";
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* ── CTA ── */}
        <Link
          href="/dashboard"
          className="hidden rounded-full px-5 py-2 text-sm font-semibold no-underline transition-all duration-200 md:inline-flex"
          style={{
            background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
            color: "var(--text-inverse)",
            boxShadow: "var(--shadow-sm)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.boxShadow = "var(--shadow-md)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "var(--shadow-sm)";
          }}
        >
          Get Started
        </Link>

        {/* ── Mobile toggle ── */}
        <button
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-lg md:hidden"
          style={{ background: open ? "var(--primary-glow)" : "transparent", border: "none", cursor: "pointer" }}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* ── Mobile menu ── */}
      {open && (
        <div
          className="animate-slide-down flex flex-col gap-1 px-5 pb-4 md:hidden"
        >
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-2.5 text-sm font-medium no-underline transition-colors"
              style={{ color: "var(--text-secondary)" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/dashboard"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full px-5 py-2.5 text-center text-sm font-semibold no-underline"
            style={{
              background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
              color: "var(--text-inverse)",
            }}
          >
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
}
