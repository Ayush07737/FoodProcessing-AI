"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";

const stats = [
  { label: "Products Listed", value: "128", icon: "📦", change: "+12%" },
  { label: "Revenue This Month", value: "₹2.4L", icon: "💰", change: "+8.3%" },
  { label: "Campaigns Active", value: "7", icon: "🚀", change: "+2" },
  { label: "Waste Reduction", value: "34%", icon: "♻️", change: "↓ 6%" },
];

const recentBatches = [
  { name: "Himalayan Raw Honey — 500g", status: "Listed", expiry: "2026-09-15", channel: "Amazon" },
  { name: "Wild Flower Honey — 250g", status: "Draft", expiry: "2026-08-22", channel: "Shopify" },
  { name: "Turmeric Pickle — 200g", status: "Listed", expiry: "2026-07-10", channel: "Both" },
  { name: "Mixed Fruit Jam — 350g", status: "Pending", expiry: "2026-07-28", channel: "Amazon" },
];

const quickActions = [
  { icon: "➕", title: "New Product Listing", description: "Generate AI-powered descriptions from raw data.", tag: "Create" },
  { icon: "📢", title: "Launch Campaign", description: "Create multi-channel marketing content in seconds.", tag: "Marketing" },
  { icon: "📸", title: "Generate Mockups", description: "AI lifestyle backdrops for your product photos.", tag: "Design" },
];

export default function Dashboard() {
  return (
    <>
      <Navbar />
      <main className="flex-1" style={{ background: "var(--background)" }}>
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
          {/* ── Header ── */}
          <div className="animate-fade-up mb-10">
            <h1
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ fontFamily: "var(--font-display, 'Outfit', sans-serif)", color: "var(--text-primary)" }}
            >
              Dashboard
            </h1>
            <p className="mt-2 text-base" style={{ color: "var(--text-secondary)" }}>
              Welcome back! Here&apos;s your HimShakti commerce overview.
            </p>
          </div>

          {/* ── Stats Grid ── */}
          <div className="stagger mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="animate-fade-up flex flex-col gap-2 rounded-2xl p-5 transition-all duration-200"
                style={{
                  background: "var(--surface-elevated)",
                  border: "1px solid var(--border-subtle)",
                  boxShadow: "var(--shadow-sm)",
                }}
                onMouseOver={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-md)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseOut={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-sm)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{s.icon}</span>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                    style={{
                      background: "var(--primary-glow)",
                      color: "var(--primary)",
                    }}
                  >
                    {s.change}
                  </span>
                </div>
                <span
                  className="animate-count-up text-2xl font-bold"
                  style={{ color: "var(--text-primary)", fontFamily: "var(--font-display, 'Outfit', sans-serif)" }}
                >
                  {s.value}
                </span>
                <span className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          {/* ── Two-column layout ── */}
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Recent Batches */}
            <div
              className="animate-fade-up rounded-2xl p-6 lg:col-span-2"
              style={{
                background: "var(--surface-elevated)",
                border: "1px solid var(--border-subtle)",
                boxShadow: "var(--shadow-sm)",
                animationDelay: "100ms",
              }}
            >
              <h2
                className="mb-5 text-xl font-semibold"
                style={{ fontFamily: "var(--font-display, 'Outfit', sans-serif)", color: "var(--text-primary)" }}
              >
                Recent Batches
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr style={{ borderBottom: "1px solid var(--border)" }}>
                      {["Product", "Status", "Channel", "Expiry"].map((h) => (
                        <th
                          key={h}
                          className="pb-3 font-medium"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recentBatches.map((b) => (
                      <tr
                        key={b.name}
                        className="transition-colors duration-150"
                        style={{ borderBottom: "1px solid var(--border-subtle)" }}
                        onMouseOver={(e) =>
                          ((e.currentTarget as HTMLElement).style.background = "var(--primary-glow)")
                        }
                        onMouseOut={(e) =>
                          ((e.currentTarget as HTMLElement).style.background = "transparent")
                        }
                      >
                        <td className="py-3 font-medium" style={{ color: "var(--text-primary)" }}>
                          {b.name}
                        </td>
                        <td className="py-3">
                          <span
                            className="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium"
                            style={{
                              background:
                                b.status === "Listed"
                                  ? "rgba(5,150,105,0.12)"
                                  : b.status === "Draft"
                                    ? "rgba(234,179,8,0.12)"
                                    : "rgba(14,165,233,0.12)",
                              color:
                                b.status === "Listed"
                                  ? "var(--accent)"
                                  : b.status === "Draft"
                                    ? "var(--warning)"
                                    : "var(--info)",
                            }}
                          >
                            {b.status}
                          </span>
                        </td>
                        <td className="py-3" style={{ color: "var(--text-secondary)" }}>
                          {b.channel}
                        </td>
                        <td className="py-3" style={{ color: "var(--text-tertiary)" }}>
                          {b.expiry}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions */}
            <div
              className="animate-fade-up flex flex-col gap-4"
              style={{ animationDelay: "200ms" }}
            >
              <h2
                className="text-xl font-semibold"
                style={{ fontFamily: "var(--font-display, 'Outfit', sans-serif)", color: "var(--text-primary)" }}
              >
                Quick Actions
              </h2>
              {quickActions.map((a) => (
                <Card key={a.title} {...a} />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
