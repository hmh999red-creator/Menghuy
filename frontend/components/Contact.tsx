"use client";

import { useState, useEffect, useRef } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { submitContact } from "@/lib/api";
import { SectionLabel } from "@/components/SectionLabel";

type FormState = { name: string; email: string; message: string };
type FieldErrors = Partial<Record<keyof FormState, string>>;

function GitHubSvg() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInSvg() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const contactLinks = [
  { icon: <Mail size={15} strokeWidth={1.5} />, label: "hmh999red@gmail.com", href: "mailto:hmh999red@gmail.com" },
  { icon: <GitHubSvg />, label: "github.com/hakmenghuy", href: "https://github.com/hakmenghuy" },
  { icon: <LinkedInSvg />, label: "linkedin.com/in/hakmenghuy", href: "https://linkedin.com/in/hakmenghuy" },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [apiError, setApiError] = useState<string>("");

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
      { threshold: 0.1 }
    );
    el.style.opacity = "0";
    el.style.transform = "translateY(32px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function validate(): boolean {
    const next: FieldErrors = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.email.trim()) {
      next.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address.";
    }
    if (!form.message.trim()) {
      next.message = "Message is required.";
    } else if (form.message.trim().length < 10) {
      next.message = "Message must be at least 10 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    setApiError("");
    try {
      await submitContact(form);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      if (err && typeof err === "object" && "message" in err) {
        setApiError(String((err as { message: unknown }).message));
      } else {
        setApiError("Something went wrong. Please try again.");
      }
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="relative px-6 py-24 overflow-hidden"
    >
      {/* Large bg number */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-0 top-1/2 -translate-y-1/2 font-bold leading-none hidden md:block"
        style={{ fontSize: "clamp(8rem, 16vw, 13rem)", color: "var(--fg)", opacity: 0.04, letterSpacing: "-0.05em" }}
      >05</span>

      <div className="mx-auto max-w-[1100px]">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">

          {/* Left: Info */}
          <div>
            <SectionLabel index="05" label="Contact" />
            <h2 className="mb-4 text-3xl font-bold tracking-tight" style={{ color: "var(--fg)" }}>
              Let&apos;s work together
            </h2>
            <p className="mb-10 text-sm leading-relaxed" style={{ color: "var(--color-muted, #6b7280)" }}>
              Open to freelance projects, full-time opportunities, and interesting
              conversations. Drop me a message and I&apos;ll get back to you.
            </p>

            <div className="space-y-5">
              {contactLinks.map(({ icon, label, href }) => (
                <a
                  key={href}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-3 text-sm transition-colors duration-150 hover:text-[#475569]"
                  style={{ color: "var(--color-muted, #6b7280)" }}
                >
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors duration-150 group-hover:border-[#475569] group-hover:text-[#475569]"
                    style={{ borderColor: "var(--border)", color: "var(--color-muted)" }}
                  >
                    {icon}
                  </span>
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div>
            {status === "success" ? (
              <div
                className="rounded-xl border p-6 text-sm"
                style={{ backgroundColor: "var(--bg-surface)", borderColor: "#475569", color: "var(--fg)" }}
              >
                <p className="font-semibold mb-1">Message sent!</p>
                <p style={{ color: "var(--color-muted, #6b7280)" }}>
                  Thanks for reaching out. I&apos;ll reply as soon as I can.
                </p>
                <button onClick={() => setStatus("idle")} className="mt-4 text-xs text-[#475569] hover:underline">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <Input id="name" name="name" label="Name" placeholder="MengHuy"
                  value={form.name} onChange={handleChange} error={errors.name} disabled={status === "loading"} />
                <Input id="email" name="email" type="email" label="Email" placeholder="you@example.com"
                  value={form.email} onChange={handleChange} error={errors.email} disabled={status === "loading"} />
                <Textarea id="message" name="message" label="Message" placeholder="Tell me about your project or opportunity…"
                  value={form.message} onChange={handleChange} error={errors.message} disabled={status === "loading"} />

                {apiError && <p className="text-sm text-red-500">{apiError}</p>}

                <Button type="submit" variant="primary" disabled={status === "loading"} className="w-full sm:w-auto">
                  {status === "loading" ? (
                    <>
                      <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                      </svg>
                      Sending…
                    </>
                  ) : "Send Message"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
