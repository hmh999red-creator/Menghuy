"use client";

import { useEffect, useRef } from "react";
import { SectionLabel } from "@/components/SectionLabel";

type TimelineItem = {
  period: string;
  role: string;
  company: string;
  description: string;
  tags: string[];
};

const items: TimelineItem[] = [
  {
    period: "2024 — Present",
    role: "Lead Full-Stack Developer",
    company: "EZE Platform",
    description:
      "Leading full-stack development of EZE — a multi-branch retail management platform. Built modules for ERP (inventory, procurement, reporting), HR (payroll, attendance, roles), CMS (content management), and POS (point of sale). Designed the database schema, REST API architecture, and React frontend with TypeScript.",
    tags: ["Laravel", "React", "TypeScript", "MySQL", "Tailwind CSS"],
  },
  {
    period: "2023 — 2024",
    role: "Full-Stack Developer",
    company: "Freelance",
    description:
      "Delivered custom web applications for small businesses in Cambodia. Projects included e-commerce stores, appointment booking systems, and internal dashboards. Worked across the full stack using Laravel APIs and React frontends.",
    tags: ["Laravel", "React", "PHP", "MySQL"],
  },
];

function TimelineEntry({ item, index }: { item: TimelineItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.style.opacity = "1";
            el.style.transform = "translateX(0)";
          }, index * 120);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    el.style.opacity = "0";
    el.style.transform = "translateX(-24px)";
    el.style.transition = "opacity 0.55s ease, transform 0.55s ease";
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div ref={ref} className="relative pl-8">
      <div
        className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#475569]"
        style={{ backgroundColor: "var(--bg)" }}
      />
      <p className="mb-1 text-xs font-medium uppercase tracking-widest" style={{ color: "#475569" }}>
        {item.period}
      </p>
      <h3 className="mb-0.5 text-base font-semibold" style={{ color: "var(--fg)" }}>
        {item.role}
      </h3>
      <p className="mb-3 text-sm font-medium" style={{ color: "var(--color-muted, #6b7280)" }}>
        {item.company}
      </p>
      <p className="mb-4 text-sm leading-relaxed" style={{ color: "var(--color-muted, #6b7280)" }}>
        {item.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md px-2.5 py-1 text-xs font-medium"
            style={{ backgroundColor: "var(--bg-surface)", color: "#475569", border: "1px solid var(--border)" }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-24 overflow-hidden" style={{ backgroundColor: "var(--bg-surface)" }}>
      {/* Large bg number */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-0 top-1/2 -translate-y-1/2 font-bold leading-none hidden md:block"
        style={{ fontSize: "clamp(8rem, 16vw, 13rem)", color: "var(--fg)", opacity: 0.04, letterSpacing: "-0.05em" }}
      >02</span>

      <div className="mx-auto max-w-[1100px]">
        <SectionLabel index="02" label="Experience" />
        <h2 className="mb-16 text-3xl font-bold tracking-tight" style={{ color: "var(--fg)" }}>
          What I&apos;ve built
        </h2>

        <div className="relative space-y-12 border-l" style={{ borderColor: "var(--border)" }}>
          {items.map((item, i) => (
            <TimelineEntry key={item.company} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
