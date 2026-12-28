"use client";

import { Asterisk, Blocks, FileUp, Smile, TestTubeDiagonal } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const metrics = [
  { value: 8, suffix: "+", label: "Microservices built", context: "Including sign-in and server-side rendering", icon: Blocks },
  { value: 80, suffix: "%", label: "Test coverage", context: "Measured with Jest across backend services", icon: TestTubeDiagonal },
  { value: 36, suffix: "%", label: "Gain in upload efficiency", context: "For bulk uploads in banking and automotive apps", icon: FileUp },
  { value: 30, suffix: "%", label: "Rise in user satisfaction", context: "Across web apps my React team built", icon: Smile },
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
      <h2 id="impact-heading" className="label mb-0 flex items-center gap-2 border-b border-white/20 pb-5">
        <Asterisk aria-hidden className="size-6 text-orange-600" strokeWidth={3} />
        Engineering impact
      </h2>
      <dl className="mt-6 grid grid-cols-2 gap-y-8 lg:grid-cols-4">
        {metrics.map(({ value, suffix, label, context, icon: Icon }, index) => {
          const progress = Math.min(1, Math.max(0, (elapsed - index * 90) / 800));
          const number = Math.round(value * (1 - (1 - progress) ** 3));
          return (
            <div key={label} className="flex flex-col border-white/20 odd:pr-3 even:border-l even:pl-3 sm:odd:pr-6 sm:even:pl-6 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-6 lg:[&:not(:last-child)]:pr-6">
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
