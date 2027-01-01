"use client";

import { Asterisk, Blocks, Box, FileUp, PanelsTopLeft, Smile, TestTubeDiagonal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/portfolio";

const metrics = [
  { value: 8, suffix: "+", label: "Microservices built", context: "I developed the microservices that power a customer loyalty platform.", icon: Blocks },
  { value: 5, suffix: "+", label: "Monolithic applications", context: "I built applications for scholarship programs, banking, healthcare, construction and the automotive industry.", icon: Box },
  { value: projects.filter(project => project.areas.Frontend).length, suffix: "", label: "Frontend applications", context: "I turned designs into responsive web interfaces using React, Angular and Next.js.", icon: PanelsTopLeft },
  { value: 80, suffix: "%", label: "Test coverage", context: "I wrote Jest tests for backend services and tracked coverage across them.", icon: TestTubeDiagonal },
  { value: 36, suffix: "%", label: "Gain in upload efficiency", context: "I optimized bulk file uploads for banking and automotive applications.", icon: FileUp },
  { value: 30, suffix: "%", label: "Rise in user satisfaction", context: "I handled React development end to end, making the web applications easier to use.", icon: Smile },
];

export function Impact() {
  const strip = useRef<HTMLElement>(null);
  const [elapsed, setElapsed] = useState(Infinity);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!strip.current || !window.IntersectionObserver || motion.matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function count(now: number) {
        const time = Math.max(0, now - start);
        setElapsed(motion.matches ? Infinity : time);
        if (!motion.matches && time < 800 + (metrics.length - 1) * 90) {
          frame = requestAnimationFrame(count);
        }
      }
      frame = requestAnimationFrame(count);
    }, { rootMargin: "0px 0px 48px" });
    observer.observe(strip.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={strip} aria-labelledby="impact-heading"
      className="my-8 rounded-3xl bg-[#1c1d1b] px-4 py-6 text-[#f8f7f2] sm:p-8 lg:my-12 lg:p-10">
      <header className="border-b border-white/20 pb-6 lg:pb-8">
        <p className="label flex items-center gap-2 text-[#c1c2bb]">
          <Asterisk aria-hidden className="size-6 text-orange-600" strokeWidth={3} />
          By the numbers
        </p>
        <h2 id="impact-heading" className="mt-3 mb-0 text-[clamp(2rem,5vw,5rem)] leading-tight tracking-[-.055em]">
          Engineering impact
        </h2>
      </header>
      <dl className="mt-6 grid grid-cols-2 gap-y-8 md:grid-cols-3">
        {metrics.map(({ value, suffix, label, context, icon: Icon }, index) => {
          const progress = Math.min(1, Math.max(0, (elapsed - index * 90) / 800));
          const number = Math.round(value * (1 - (1 - progress) ** 3));
          return (
            <div key={label} className="flex flex-col border-white/20 max-md:odd:pr-3 max-md:even:border-l max-md:even:pl-3 md:px-5 md:[&:nth-child(3n+1)]:pl-0 md:[&:nth-child(3n)]:pr-0 md:[&:not(:nth-child(3n+1))]:border-l">
              <dt className="mt-3 text-balance text-base font-medium leading-tight tracking-tight sm:text-xl">
                {label}
              </dt>
              <dd className="order-first">
                <Icon aria-hidden className="mb-4 size-5 text-[#ff8957] sm:size-6" strokeWidth={1.6} />
                <span className="sr-only">{value}{suffix}</span>
                <span aria-hidden="true" className="block text-[clamp(2.5rem,6vw,6.5rem)] font-medium leading-none tracking-[-.065em] tabular-nums">
                  {number}<span className="text-orange-600">{suffix}</span>
                </span>
              </dd>
              <dd className="mt-2 max-w-[26ch] text-pretty text-sm leading-5 text-[#c1c2bb]">{context}</dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
