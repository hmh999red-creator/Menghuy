"use client";

import { useEffect, useRef, useState } from "react";
import { SectionLabel } from "@/components/SectionLabel";

type SkillGroup = {
  category: string;
  proficiency: number;
  skills: { name: string; primary?: boolean }[];
};

const groups: SkillGroup[] = [
  {
    category: "Backend",
    proficiency: 88,
    skills: [
      { name: "Laravel", primary: true },
      { name: "PHP", primary: true },
      { name: "MySQL", primary: true },
      { name: "Eloquent ORM" },
    ],
  },
  {
    category: "Frontend",
    proficiency: 83,
    skills: [
      { name: "React", primary: true },
      { name: "Next.js", primary: true },
      { name: "TypeScript", primary: true },
      { name: "Tailwind CSS", primary: true },
    ],
  },
  {
    category: "Tools & Infra",
    proficiency: 72,
    skills: [
      { name: "Git & GitHub" },
      { name: "Docker" },
      { name: "Postman" },
      { name: "Linux" },
    ],
  },
];

const R = 32;
const CIRC = 2 * Math.PI * R;

function RadialRing({ percent, visible }: { percent: number; visible: boolean }) {
  const dash = (percent / 100) * CIRC;
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" className="mb-4">
      <circle cx="44" cy="44" r={R} fill="none" stroke="var(--border)" strokeWidth="4" />
      <circle
        cx="44" cy="44" r={R}
        fill="none"
        stroke="#475569"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={CIRC}
        strokeDashoffset={visible ? CIRC - dash : CIRC}
        transform="rotate(-90 44 44)"
        style={{ transition: "stroke-dashoffset 1.3s cubic-bezier(0.34,1.56,0.64,1)" }}
      />
      <text
        x="44" y="48"
        textAnchor="middle"
        fontSize="13"
        fontWeight="600"
        fill="var(--fg)"
        style={{ opacity: visible ? 1 : 0, transition: "opacity 0.4s ease 0.6s" }}
      >
        {percent}%
      </text>
    </svg>
  );
}

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} className="relative px-6 py-24 overflow-hidden" style={{ backgroundColor: "var(--bg-surface)" }}>
      {/* Large bg number */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-0 top-1/2 -translate-y-1/2 font-bold leading-none hidden md:block"
        style={{ fontSize: "clamp(8rem, 16vw, 13rem)", color: "var(--fg)", opacity: 0.04, letterSpacing: "-0.05em" }}
      >04</span>

      <div className="mx-auto max-w-[1100px]">
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <SectionLabel index="04" label="Skills" />
          <h2 className="mb-12 text-3xl font-bold tracking-tight" style={{ color: "var(--fg)" }}>
            What I work with
          </h2>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          {groups.map((group, groupIndex) => (
            <div key={group.category}>
              <div
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(16px)",
                  transition: `opacity 0.5s ease ${groupIndex * 120}ms, transform 0.5s ease ${groupIndex * 120}ms`,
                }}
              >
                <RadialRing percent={group.proficiency} visible={visible} />
                <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest" style={{ color: "var(--fg)" }}>
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, skillIndex) => (
                  <span
                    key={skill.name}
                    className="rounded-lg px-3 py-1.5 text-sm font-medium cursor-default"
                    style={{
                      backgroundColor: skill.primary ? "#475569" : "var(--bg)",
                      color: skill.primary ? "#ffffff" : "var(--color-muted, #6b7280)",
                      border: skill.primary ? "1px solid #475569" : "1px solid var(--border)",
                      opacity: visible ? undefined : 0,
                      transition: "transform 0.15s ease",
                      ...(visible && {
                        animation: "fade-up 0.4s ease both",
                        animationDelay: `${100 + groupIndex * 120 + skillIndex * 70}ms`,
                      }),
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.transform = "scale(1.08) translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.transform = "scale(1) translateY(0)";
                    }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
