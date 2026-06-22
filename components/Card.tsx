"use client";

interface CardProps {
  icon: string;
  title: string;
  description: string;
  tag?: string;
  href?: string;
}

export default function Card({ icon, title, description, tag, href }: CardProps) {
  const Wrapper = href ? "a" : "div";

  return (
    <Wrapper
      {...(href ? { href } : {})}
      className="group relative flex flex-col gap-4 rounded-2xl p-6 no-underline transition-all duration-300"
      style={{
        background: "var(--surface-elevated)",
        border: "1px solid var(--border-subtle)",
        boxShadow: "var(--shadow-sm)",
        cursor: href ? "pointer" : "default",
      }}
      onMouseOver={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--primary)";
        (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-lg)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
      }}
      onMouseOut={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
        (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-sm)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      {/* Icon */}
      <div
        className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl"
        style={{ background: "var(--primary-glow)" }}
      >
        {icon}
      </div>

      {/* Tag */}
      {tag && (
        <span
          className="inline-flex w-fit rounded-full px-3 py-0.5 text-xs font-medium"
          style={{ background: "var(--primary-glow)", color: "var(--primary)" }}
        >
          {tag}
        </span>
      )}

      {/* Content */}
      <h3
        className="text-lg font-semibold"
        style={{ color: "var(--text-primary)", fontFamily: "var(--font-display, 'Outfit', sans-serif)", margin: 0 }}
      >
        {title}
      </h3>
      <p
        className="text-sm leading-relaxed"
        style={{ color: "var(--text-secondary)", margin: 0 }}
      >
        {description}
      </p>

      {/* Hover gradient border glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300"
        style={{
          background: "linear-gradient(135deg, var(--primary-glow), transparent)",
          opacity: 0,
        }}
      />
    </Wrapper>
  );
}
