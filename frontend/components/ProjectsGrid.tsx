"use client";

import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/Card";
import { type Project } from "@/lib/api";

function TiltCard({ project, index, visible }: { project: Project; index: number; visible: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotX = ((y - rect.height / 2) / rect.height) * -10;
    const rotY = ((x - rect.width / 2) / rect.width) * 10;
    el.style.transition = "transform 0.1s ease";
    el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;
  };

  const onMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transition = "transform 0.45s ease";
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        opacity: visible ? undefined : 0,
        ...(visible && {
          animation: "fade-up 0.5s ease both",
          animationDelay: `${index * 110}ms`,
        }),
      }}
    >
      <Card className="flex flex-col gap-4 h-full">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold leading-snug" style={{ color: "var(--fg)" }}>
            {project.title}
          </h3>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-[#475569] hover:text-[#334155] transition-colors"
              aria-label={`View ${project.title}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          )}
        </div>
        <p className="flex-1 text-sm leading-relaxed" style={{ color: "var(--color-muted, #6b7280)" }}>
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md px-2.5 py-1 text-xs font-medium"
              style={{ backgroundColor: "var(--bg)", color: "#475569", border: "1px solid var(--border)" }}
            >
              {tech}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid gap-5 sm:grid-cols-2">
      {projects.map((project, i) => (
        <TiltCard key={project.id} project={project} index={i} visible={visible} />
      ))}
    </div>
  );
}
