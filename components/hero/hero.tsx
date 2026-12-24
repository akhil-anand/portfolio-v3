"use client";

import type { ReactNode } from "react";
import { HeroControls } from "./hero-controls";
import { Illustration } from "./illustrations";
import { scenes } from "./scenes";
import { useHeroScroll } from "./use-hero-scroll";

export function Hero({ children }: { children: ReactNode }) {
  const { track, drawing } = useHeroScroll();

  return (
    <section ref={track} className="story">
      <div className="pin">
        {children}
        <div className="stage">
          {scenes.map(({ label, title, copy }, index) => {
            const Heading = index === 0 ? "h1" : "h2";
            return (
              <div key={label} className="scene">
                <div className="copy">
                  <p className="label flex items-center gap-3">
                    <span className="size-2.5 rounded-full bg-orange-600" />
                    {label}
                  </p>
                  <Heading>
                    {title[0]}<br />{title[1]}<span className="text-orange-600">.</span>
                  </Heading>
                  <p className="max-w-[25em] leading-relaxed tracking-tight text-neutral-600 lg:text-xl">{copy}</p>
                </div>
                <Illustration index={index} ref={index === 0 ? drawing : null} />
              </div>
            );
          })}
        </div>
        <HeroControls />
      </div>
    </section>
  );
}
