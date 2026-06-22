"use client";

import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/login", label: "Login" },
];

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        background: "var(--surface)",
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 py-10 sm:flex-row sm:justify-between sm:px-8">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg text-sm"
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
            className="text-sm font-semibold"
            style={{ color: "var(--text-primary)", fontFamily: "var(--font-display, 'Outfit', sans-serif)" }}
          >
            HimShakti AutoCommerce
          </span>
        </div>

        {/* Nav */}
        <div className="flex items-center gap-6">
          {footerLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm no-underline transition-colors duration-200"
              style={{ color: "var(--text-tertiary)" }}
              onMouseOver={(e) => (e.currentTarget.style.color = "var(--primary)")}
              onMouseOut={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-xs" style={{ color: "var(--text-tertiary)", margin: 0 }}>
          © {new Date().getFullYear()} HimShakti. Built with ❤️ in Uttarakhand.
        </p>
      </div>
    </footer>
  );
}
