"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const milestones = [
  { year: "2024", title: "Founded in Haldwani", description: "HimShakti Food Processing Unit established to bring Himalayan artisan goods to market." },
  { year: "2025", title: "First AI Pilot", description: "Integrated AI-powered product listing generation, reducing launch time by 80%." },
  { year: "2026", title: "AutoCommerce Engine", description: "Full D2C pipeline — content, visuals, and waste prediction — all automated." },
];

const team = [
  { emoji: "👩‍💼", name: "Priya Sharma", role: "Founder & CEO", bio: "Drives the vision of empowering rural food artisans through technology." },
  { emoji: "👨‍💻", name: "Rahul Bisht", role: "Lead Engineer", bio: "Architects the AI pipeline and full-stack platform infrastructure." },
  { emoji: "👩‍🎨", name: "Ananya Joshi", role: "Design Lead", bio: "Crafts intuitive interfaces that bridge rural producers and urban buyers." },
];

const values = [
  { icon: "🌿", title: "Sustainability First", text: "Minimizing food waste through predictive AI and smart inventory." },
  { icon: "🤝", title: "Fair Commerce", text: "Eliminating predatory middlemen to ensure artisans earn what they deserve." },
  { icon: "⚡", title: "AI-Powered Speed", text: "From raw ingredient data to live storefront in minutes, not months." },
  { icon: "🏔️", title: "Rooted in Uttarakhand", text: "Built by and for the Himalayan food processing community." },
];

export default function About() {
  return (
    <>
      <Navbar />
      <main className="flex-1" style={{ background: "var(--background)" }}>

        {/* ── Hero ── */}
        <section className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at 50% 0%, var(--primary-glow) 0%, transparent 60%)",
              opacity: 0.6,
            }}
          />
          <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
            <span
              className="animate-fade-up mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
              style={{ background: "var(--primary-glow)", color: "var(--primary)", border: "1px solid var(--border-subtle)" }}
            >
              Our Story
            </span>
            <h1
              className="animate-fade-up text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
              style={{ fontFamily: "var(--font-display, 'Outfit', sans-serif)", color: "var(--text-primary)", animationDelay: "80ms" }}
            >
              Empowering <span className="gradient-text">Himalayan Artisans</span> Through AI
            </h1>
            <p
              className="animate-fade-up mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: "var(--text-secondary)", animationDelay: "160ms" }}
            >
              HimShakti bridges the gap between rural food processing excellence and modern
              digital commerce — giving artisan producers the tools to compete on a global stage.
            </p>
          </div>
        </section>

        {/* ── Values ── */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <h2
            className="mb-10 text-center text-3xl font-bold tracking-tight"
            style={{ fontFamily: "var(--font-display, 'Outfit', sans-serif)", color: "var(--text-primary)" }}
          >
            What We Stand For
          </h2>
          <div className="stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div
                key={v.title}
                className="animate-fade-up flex flex-col items-center gap-3 rounded-2xl p-6 text-center transition-all duration-300"
                style={{
                  background: "var(--surface-elevated)",
                  border: "1px solid var(--border-subtle)",
                  boxShadow: "var(--shadow-sm)",
                }}
                onMouseOver={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-lg)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--primary)";
                }}
                onMouseOut={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-sm)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
                }}
              >
                <span className="text-3xl">{v.icon}</span>
                <h3 className="text-base font-semibold" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display, 'Outfit', sans-serif)" }}>
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{v.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Timeline ── */}
        <section
          className="py-16"
          style={{ background: "var(--surface)" }}
        >
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <h2
              className="mb-12 text-center text-3xl font-bold tracking-tight"
              style={{ fontFamily: "var(--font-display, 'Outfit', sans-serif)", color: "var(--text-primary)" }}
            >
              Our <span className="gradient-text">Journey</span>
            </h2>
            <div className="relative flex flex-col gap-10">
              {/* vertical line */}
              <div
                className="absolute left-5 top-2 hidden h-full w-px sm:block"
                style={{ background: "var(--border)" }}
              />
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className="animate-fade-up flex gap-6 sm:pl-14"
                  style={{ animationDelay: `${i * 120}ms` }}
                >
                  <div
                    className="relative z-10 hidden h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold sm:flex"
                    style={{
                      background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
                      color: "var(--text-inverse)",
                      marginLeft: "-3.25rem",
                    }}
                  >
                    {m.year.slice(-2)}
                  </div>
                  <div
                    className="flex-1 rounded-2xl p-5 transition-all duration-200"
                    style={{ background: "var(--surface-elevated)", border: "1px solid var(--border-subtle)", boxShadow: "var(--shadow-sm)" }}
                    onMouseOver={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-md)";
                    }}
                    onMouseOut={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-sm)";
                    }}
                  >
                    <span className="text-xs font-semibold sm:hidden" style={{ color: "var(--primary)" }}>{m.year}</span>
                    <h3 className="text-lg font-semibold" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display, 'Outfit', sans-serif)" }}>
                      {m.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{m.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Team ── */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <h2
            className="mb-10 text-center text-3xl font-bold tracking-tight"
            style={{ fontFamily: "var(--font-display, 'Outfit', sans-serif)", color: "var(--text-primary)" }}
          >
            Meet the Team
          </h2>
          <div className="stagger grid gap-6 sm:grid-cols-3">
            {team.map((t) => (
              <div
                key={t.name}
                className="animate-fade-up flex flex-col items-center gap-4 rounded-2xl p-8 text-center transition-all duration-300"
                style={{
                  background: "var(--surface-elevated)",
                  border: "1px solid var(--border-subtle)",
                  boxShadow: "var(--shadow-sm)",
                }}
                onMouseOver={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-lg)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--primary)";
                }}
                onMouseOut={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-sm)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
                }}
              >
                <div
                  className="flex h-20 w-20 items-center justify-center rounded-full text-4xl"
                  style={{ background: "var(--primary-glow)" }}
                >
                  {t.emoji}
                </div>
                <h3 className="text-lg font-semibold" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display, 'Outfit', sans-serif)" }}>
                  {t.name}
                </h3>
                <span className="text-xs font-medium rounded-full px-3 py-1" style={{ background: "var(--primary-glow)", color: "var(--primary)" }}>
                  {t.role}
                </span>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{t.bio}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
