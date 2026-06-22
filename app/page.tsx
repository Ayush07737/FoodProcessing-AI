import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

const features = [
  {
    icon: "📝",
    title: "Smart Product Listings",
    description:
      "Auto-generate SEO-optimized descriptions for Amazon & Shopify from basic ingredient data.",
    tag: "AI Content",
  },
  {
    icon: "🎬",
    title: "Multi-Channel Marketing",
    description:
      "Create blog posts, Instagram Reel scripts, and ad copy — all tailored to urban buyer personas.",
    tag: "Marketing",
  },
  {
    icon: "🖼️",
    title: "Visual Mockup Generator",
    description:
      "Generate lifestyle product backdrops using text-to-image AI, based on natural ingredients.",
    tag: "Design",
  },
  {
    icon: "📊",
    title: "Waste Prediction Dashboard",
    description:
      "Track batch expiry and auto-draft flash-sale campaigns to reduce spoilage and maximize revenue.",
    tag: "Analytics",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />

        {/* ── Features Grid ── */}
        <section
          className="mx-auto max-w-7xl px-5 py-20 sm:px-8"
          style={{ background: "var(--background)" }}
        >
          <div className="mb-12 text-center">
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{
                fontFamily: "var(--font-display, 'Outfit', sans-serif)",
                color: "var(--text-primary)",
              }}
            >
              Everything You Need to{" "}
              <span className="gradient-text">Scale D2C</span>
            </h2>
            <p
              className="mx-auto mt-4 max-w-lg text-base"
              style={{ color: "var(--text-secondary)" }}
            >
              From raw ingredients to a complete digital storefront — automated,
              optimized, and ready to sell.
            </p>
          </div>

          <div className="stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Card key={f.title} {...f} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
