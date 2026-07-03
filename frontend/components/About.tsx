"use client";

import { useEffect, useRef, useState } from "react";
import { SectionLabel } from "@/components/SectionLabel";

function Counter({ target, suffix = "", label }: { target: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) { setStarted(true); obs.disconnect(); } },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let frame: number;
    const duration = 1400;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, target]);

  return (
    <div ref={ref} className="flex flex-col gap-1">
      <span className="text-3xl font-bold tracking-tight" style={{ color: "var(--fg)" }}>
        {count}{suffix}
      </span>
      <span className="text-xs font-medium uppercase tracking-widest" style={{ color: "#475569" }}>
        {label}
      </span>
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    el.style.opacity = "0";
    el.style.transform = "translateY(32px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="relative px-6 py-24 overflow-hidden">
      {/* Large bg number */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-0 top-1/2 -translate-y-1/2 font-bold leading-none hidden md:block"
        style={{ fontSize: "clamp(8rem, 16vw, 13rem)", color: "var(--fg)", opacity: 0.04, letterSpacing: "-0.05em" }}
      >01</span>

      <div className="mx-auto max-w-[1100px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div>
            <SectionLabel index="01" label="About" />
            <h2 className="text-3xl font-bold tracking-tight" style={{ color: "var(--fg)" }}>
              Who I am
            </h2>
          </div>

          <div className="md:mt-1">
            <p className="mb-10 text-base leading-relaxed" style={{ color: "var(--color-muted, #6b7280)" }}>
              I&apos;m a 19-year-old full-stack developer from Phnom Penh, leading development on EZE
              — a retail platform serving multi-branch businesses across ERP, HR, CMS, and POS
              workflows. I care about clean systems, atomic operations, and code that doesn&apos;t
              break at 2am. Currently studying English toward Cambridge B2 and planning to study
              in Europe.
            </p>

            <div
              className="grid grid-cols-3 gap-6 pt-8"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <Counter target={2} suffix="+" label="Years exp." />
              <Counter target={10} suffix="+" label="Projects" />
              <Counter target={4} suffix="" label="Modules led" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
