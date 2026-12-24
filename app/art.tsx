"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate } from "animejs";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Illustration, type MorphHandle } from "./illustrations";

const scenes = [
  {
    label: "Full-stack developer", title: ["Akhil", "Anand"],
    copy: "I’ve spent 6+ years building web apps, from React interfaces and backend APIs to databases and CI/CD pipelines.",
  },
  {
    label: "Backend engineering", title: ["Distributed", "systems"],
    copy: "When several clients ask for the same forecast, my Weather API Proxy can serve a cached response. That saves a round trip to the weather service.",
  },
  {
    label: "Mobile web", title: ["Mobile", "interfaces"],
    copy: "SplitTrip helps friends settle expenses on the go. I calculate shares in whole cents so the amounts on everyone’s screen add up to the bill.",
  },
  {
    label: "System design", title: ["Software", "architecture"],
    copy: "In Studio Desk, a single interface connects React components to project actions. I can change how the app stores data without rewriting the screens.",
  },
];

export function Art({ children }: { children: ReactNode }) {
  const drawing = useRef<MorphHandle>(null);
  const track = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = track.current!;
    const pin = root.querySelector<HTMLElement>(".pin")!;
    const panels = Array.from(root.querySelectorAll<HTMLElement>(".scene"));
    const controls = Array.from(root.querySelectorAll<HTMLButtonElement>(".steps button"));
    const media = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 560px) and (min-width: 340px)");
    let dispose = () => {};

    function setup() {
      dispose();
      if (!media.matches) return;
      root.classList.add("enhanced");
      const progress = { scene: 0 };
      const morph = animate(progress, {
        scene: [0, scenes.length-1], duration: 3000, ease: "linear", autoplay: false,
      });
      let frame = 0;
      function update() {
        frame = 0;
        const distance = root.offsetHeight - pin.offsetHeight;
        const position = Math.max(0, Math.min(3, -root.getBoundingClientRect().top / distance * 3.5));
        morph.seek(position * 1000);
        drawing.current?.renderAt(progress.scene);
        panels.forEach((panel,i) => {

          const active = Math.round(position) === i;
          panel.classList.toggle("active", active);
          controls[i].setAttribute("aria-current", String(active));

        });
      }
      function schedule() {
        if (!frame) frame = requestAnimationFrame(update);
      }
      controls.forEach((button,i) => {
        button.onclick = () => window.scrollTo({
          top: scrollY + root.getBoundingClientRect().top + (root.offsetHeight-pin.offsetHeight)*i/3.5,
          behavior: "smooth",
        });
      });
      update();
      window.addEventListener("scroll", schedule, {passive:true});
      window.addEventListener("resize", schedule);
      dispose = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        morph.revert();
        drawing.current?.renderAt(0);
        panels.forEach(panel=>panel.classList.remove("active"));
        controls.forEach(button=>{button.onclick = null;});
        root.classList.remove("enhanced");
        dispose = () => {};
      };
    }
    setup();
    media.addEventListener("change", setup);
    return () => {
      media.removeEventListener("change", setup);
      dispose();
    };
  }, []);

  return <section ref={track} className="story">
    <div className="pin">
      {children}
      <div className="stage">
        {scenes.map(({label,title,copy}, index)=>{
          const Heading = index === 0 ? "h1" : "h2";
          return <div key={label} className="scene">
            <div className="copy">
              <p className="label flex items-center gap-3"><span className="size-2.5 rounded-full bg-orange-600"/>{label}</p>
              <Heading>{title[0]}<br/>{title[1]}<span className="text-orange-600">.</span></Heading>
              <p className="max-w-[25em] leading-relaxed tracking-tight text-neutral-600 lg:text-xl">{copy}</p>
            </div>
            <Illustration index={index} ref={index === 0 ? drawing : null}/>
          </div>;
        })}
      </div>
      <div className="story-footer">
        <Button asChild className="gap-4 rounded-full bg-neutral-950 px-5 text-sm font-medium text-white hover:bg-orange-700"><a href="#work">View my work <ArrowDown/></a></Button>
        <div className="steps">
          <span className="label hidden lg:inline">Scroll to explore ↓</span>
          {scenes.map(({title},i)=><button key={i} aria-label={title.join(" ")} type="button">0{i+1}</button>)}
        </div>
      </div>
    </div>
  </section>;
}



