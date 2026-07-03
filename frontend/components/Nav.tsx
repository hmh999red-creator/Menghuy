"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const sectionIds = ["hero", "about", "experience", "projects", "skills", "contact"];

export default function Nav() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((obs) => obs?.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const ThemeIcon = () => theme === "dark" ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "backdrop-blur-xl" : ""}`}
        style={{
          backgroundColor: scrolled
            ? theme === "dark" ? "rgba(10,10,10,0.72)" : "rgba(255,255,255,0.72)"
            : "transparent",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
          boxShadow: scrolled ? "0 0 28px rgba(0,0,0,0.06)" : "none",
        }}
      >
        <div className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-4">
          <a href="#hero" className="text-sm font-semibold tracking-tight" style={{ color: "var(--fg)" }}>
            MengHuy
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {links.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative text-sm pb-1 transition-colors duration-150 hover:text-[var(--fg)]"
                  style={{ color: isActive ? "var(--fg)" : "var(--color-muted, #6b7280)" }}
                >
                  {link.label}
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#475569]"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? "scaleX(1)" : "scaleX(0)",
                      transition: "opacity 0.25s ease, transform 0.25s ease",
                      transformOrigin: "left",
                    }}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-150 hover:border-[#475569] hover:text-[#475569] focus:outline-none"
              style={{ borderColor: "var(--border)", color: "var(--color-muted, #6b7280)" }}
            >
              <ThemeIcon />
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-150 hover:border-[#475569] hover:text-[#475569]"
              style={{ borderColor: "var(--border)", color: "var(--color-muted, #6b7280)" }}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[100] flex flex-col md:hidden"
          style={{ backgroundColor: "var(--bg)" }}
        >
          <div
            className="flex items-center justify-between px-6 py-4 flex-shrink-0"
            style={{ borderBottom: "1px solid var(--border)" }}
          >
            <span className="text-sm font-semibold" style={{ color: "var(--fg)" }}>MengHuy</span>
            <div className="flex items-center gap-2">
              <button
                onClick={toggle}
                aria-label="Toggle dark mode"
                className="flex h-9 w-9 items-center justify-center rounded-lg border"
                style={{ borderColor: "var(--border)", color: "var(--color-muted, #6b7280)" }}
              >
                <ThemeIcon />
              </button>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg border"
                style={{ borderColor: "var(--border)", color: "var(--color-muted, #6b7280)" }}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <nav className="flex flex-col flex-1 justify-center px-8">
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between py-5 animate-fade-up"
                style={{
                  borderBottom: "1px solid var(--border)",
                  animationDelay: `${i * 55}ms`,
                  color: "var(--fg)",
                  textDecoration: "none",
                }}
              >
                <span className="text-3xl font-bold tracking-tight">{link.label}</span>
                <span
                  className="font-mono text-xs opacity-30 group-hover:opacity-80 transition-opacity"
                  style={{ color: "#475569" }}
                >
                  0{i + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="px-8 py-8 flex-shrink-0">
            <p className="text-xs" style={{ color: "var(--color-muted)" }}>hmh999red@gmail.com</p>
          </div>
        </div>
      )}
    </>
  );
}
