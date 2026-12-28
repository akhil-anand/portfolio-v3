"use client";

import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { email, github } from "@/lib/portfolio";

export function Contact() {
  const [message, setMessage] = useState("");
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 3000);
    return () => window.clearTimeout(timer);
  }, [message]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage("Select the email address to copy it manually.");
    }
  }

  return (
    <footer id="contact" className="border-t pt-16 pb-8 md:pt-24">
      <div className="contact-intro">
        <p className="label mb-6 text-accent-ink">Let’s talk</p>
        <h2 className="mb-8 text-[clamp(2.8rem,8.6vw,9rem)] leading-[.96]">
          Let’s build something<br />together<span className="inline-block text-orange-600 motion-safe:animate-bounce">.</span>
        </h2>
        <p className="max-w-lg text-lg text-muted">Have a project in mind, a role to discuss, or a question about my work? Send me an email.</p>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3 md:gap-6">
        <a className="inline-flex items-center gap-1 text-[clamp(1rem,4.3vw,3.75rem)] tracking-tight underline decoration-1 underline-offset-8" href={"mailto:" + email}>
          {email}<ArrowUpRight aria-hidden className="size-[.85em]" />
        </a>
        <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address"
          className="grid size-11 cursor-pointer place-items-center rounded-full border border-ink hover:bg-ink hover:text-page motion-safe:transition-transform motion-safe:hover:scale-110">
          {message === "Email copied" ? <Check className="size-5" /> : <Copy className="size-5" />}
        </button>
      </div>
      <p role="status" className="mt-3 min-h-6 text-sm text-accent-ink">{message}</p>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t pt-6 text-sm">
        <span className="text-muted">© {year} Akhil Anand</span>
        <a href={github} className="flex items-center gap-1 rounded-full border px-4 py-2 motion-safe:transition-transform motion-safe:hover:-translate-y-1">GitHub <ArrowUpRight className="size-4" /></a>
        <a href="#top" className="flex items-center gap-2">Back to top <ArrowUp className="size-4" /></a>
      </div>
    </footer>
  );
}
