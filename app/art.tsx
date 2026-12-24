"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate } from "animejs";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Illustration, type MorphHandle } from "./illustrations";

const scenes = [
  {
    label: "Full-stack developer", title: ["Akhil", "Anand"],
    copy: "I’ve spent 6+ years building full-stack applications. On the web, I use React, Angular and Next.js to turn designs into working interfaces.",
  },
  {
    label: "Backend engineering", title: ["Distributed", "systems"],
    copy: "I build APIs and microservices with Node.js, Express and NestJS. My weather proxy caches forecasts so repeat requests can skip a call to the weather service.",
  },
  {
    label: "Frontend engineering", title: ["Mobile", "interfaces"],
    copy: "I build mobile apps with React Native and responsive web apps with React. In SplitTrip, friends can check expenses and settle up from a phone.",
  },
  {
    label: "System design", title: ["Design", "patterns"],
    copy: "In Studio Desk, a Facade gives React components one place to call project actions. I use the Repository pattern to keep queries out of business logic.",
  },
  {
    label: "Databases", title: ["Data &", "search"],
    copy: "I model documents in MongoDB and relational data in PostgreSQL and Microsoft SQL Server. For full-text search, I use Elasticsearch.",
  },
  {
    label: "Apache Kafka", title: ["Event", "messaging"],
    copy: "I use Kafka to pass events between services. A producer writes to a topic, and consumers can read the same events at their own pace.",
  },
  {
    label: "DevOps & CI/CD", title: ["Build &", "deploy"],
    copy: "I automate builds and tests with GitHub Actions, package services in Docker containers and deploy them to AWS or on-premises servers.",
  },
];

const last = scenes.length - 1;
const scrollLength = last + 0.5;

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
      root.style.height = `${(scrollLength + 1)*100}svh`;
      root.classList.add("enhanced");
      const progress = { scene: 0 };
      const morph = animate(progress, {
        scene: [0, last], duration: last * 1000, ease: "linear", autoplay: false,
      });
      let frame = 0;
      function update() {
        frame = 0;
        const distance = root.offsetHeight - pin.offsetHeight;
        const position = Math.max(0, Math.min(last, -root.getBoundingClientRect().top / distance * scrollLength));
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
          top: scrollY + root.getBoundingClientRect().top + (root.offsetHeight-pin.offsetHeight)*i/scrollLength,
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
        root.style.removeProperty("height");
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
        <Button asChild className="gap-4 rounded-full bg-neutral-950 px-5 text-sm font-medium text-white hover:bg-orange-700"><a href="#work" aria-label="View my work"><span className="hidden sm:inline">View my work</span><span className="sm:hidden">Work</span><ArrowDown/></a></Button>
        <div className="steps">
          <span className="label hidden lg:inline">Scroll to explore ↓</span>
          {scenes.map(({title},i)=><button key={i} title={title.join(" ")} aria-label={title.join(" ")} type="button">0{i+1}</button>)}
        </div>
      </div>
    </div>
  </section>;
}
