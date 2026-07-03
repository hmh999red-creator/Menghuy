"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Particles from "@/components/Particles";
import MagneticWrapper from "@/components/MagneticWrapper";

function GitHubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const FULL_TITLE = "Lead Full-Stack Developer";

export default function Hero() {
  const [showH1Cursor, setShowH1Cursor] = useState(true);
  const [displayTitle, setDisplayTitle] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setShowH1Cursor(false), 480);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const delay = setTimeout(() => {
      let i = 0;
      const tick = setInterval(() => {
        i++;
        setDisplayTitle(FULL_TITLE.slice(0, i));
        if (i >= FULL_TITLE.length) clearInterval(tick);
      }, 52);
      return () => clearInterval(tick);
    }, 520);
    return () => clearTimeout(delay);
  }, []);

  const typingDone = displayTitle.length >= FULL_TITLE.length;

  return (
    <section
      id="hero"
      className="relative flex flex-col min-h-screen justify-center px-6 overflow-hidden hero-gradient"
    >
      <Particles />

      <div className="relative z-10 mx-auto w-full max-w-[1100px]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-14">

          {/* Photo — top on mobile, right on desktop */}
          <div
            className="order-1 md:order-2 flex justify-center md:justify-end flex-shrink-0 animate-fade-up"
            style={{ animationDelay: "0ms" }}
          >
            <div className="relative inline-block">
              {/* Dot grid decoration */}
              <div
                className="absolute -right-5 -bottom-5 w-28 h-28 pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(circle, #475569 1.5px, transparent 1.5px)",
                  backgroundSize: "14px 14px",
                  opacity: 0.22,
                }}
                aria-hidden="true"
              />

              {/* Offset decorative ring */}
              <div
                className="absolute rounded-full pointer-events-none"
                style={{
                  inset: 0,
                  border: "1.5px solid #475569",
                  opacity: 0.2,
                  transform: "translate(10px, 10px)",
                }}
                aria-hidden="true"
              />

              {/* Pulse ring + photo */}
              <div
                className="relative inline-block rounded-full"
                style={{ animation: "pulse-ring 2.5s ease-out infinite", animationDelay: "1.8s" }}
              >
                <div
                  className="relative h-52 w-52 md:h-64 md:w-64 overflow-hidden rounded-full"
                  style={{ border: "2px solid var(--border)" }}
                >
                  <Image
                    src="/profile.jpg"
                    alt="MengHuy"
                    fill
                    sizes="(max-width: 768px) 208px, 256px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Text content — bottom on mobile, left on desktop */}
          <div className="order-2 md:order-1 flex-1 min-w-0">
            <p
              className="mb-5 text-sm font-medium tracking-widest uppercase animate-fade-up"
              style={{ color: "#475569", animationDelay: "120ms" }}
            >
              Phnom Penh, Cambodia
            </p>

            <h1
              className="mb-5 text-6xl font-bold tracking-tighter leading-none md:text-8xl lg:text-9xl animate-fade-up"
              style={{ color: "var(--fg)", animationDelay: "220ms" }}
            >
              MengHuy.
              {showH1Cursor && (
                <span
                  aria-hidden="true"
                  style={{ display: "inline-block", marginLeft: "4px", fontWeight: 300, animation: "blink 0.8s step-end infinite" }}
                >|</span>
              )}
            </h1>

            <h2
              className="mb-8 text-xl font-normal md:text-2xl animate-fade-up"
              style={{ color: "var(--color-muted, #6b7280)", animationDelay: "360ms", minHeight: "2rem" }}
            >
              {displayTitle || " "}
              {!typingDone && displayTitle.length > 0 && (
                <span
                  aria-hidden="true"
                  style={{ display: "inline-block", marginLeft: "1px", fontWeight: 300, animation: "blink 0.6s step-end infinite" }}
                >|</span>
              )}
            </h2>

            <div className="mb-10 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "500ms" }}>
              <MagneticWrapper>
                <Button
                  variant="contrast"
                  onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
                >
                  View Work
                </Button>
              </MagneticWrapper>
              <MagneticWrapper>
                <Button
                  variant="secondary"
                  onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Contact Me
                </Button>
              </MagneticWrapper>
            </div>

            <div className="flex items-center gap-5 animate-fade-up" style={{ animationDelay: "640ms" }}>
              <a href="https://github.com/hakmenghuy" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                className="transition-colors hover:text-[#475569]" style={{ color: "var(--color-muted, #6b7280)" }}>
                <GitHubIcon size={20} />
              </a>
              <a href="https://linkedin.com/in/hakmenghuy" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                className="transition-colors hover:text-[#475569]" style={{ color: "var(--color-muted, #6b7280)" }}>
                <LinkedInIcon size={20} />
              </a>
              <a href="mailto:hmh999red@gmail.com" aria-label="Email"
                className="transition-colors hover:text-[#475569]" style={{ color: "var(--color-muted, #6b7280)" }}>
                <Mail size={20} strokeWidth={1.5} />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
