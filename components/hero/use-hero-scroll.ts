import { useEffect, useRef } from "react";
import { animate } from "animejs";
import type { MorphHandle } from "./illustrations";
import { scenes } from "./scenes";

const last = scenes.length - 1;
const scrollLength = last + 0.5;

export function useHeroScroll() {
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
      let timer = 0;
      let startY = window.scrollY;
      function sceneHeight() {
        return (root.offsetHeight - pin.offsetHeight) / scrollLength;
      }
      function goToScene(index: number) {
        window.scrollTo({
          top: window.scrollY + root.getBoundingClientRect().top + sceneHeight() * index,
          behavior: "smooth",
        });
      }
      function settle() {
        const delta = window.scrollY - startY;
        startY = window.scrollY;
        const height = sceneHeight();
        const offset = -root.getBoundingClientRect().top;
        // Leave the final hold and the rest of the page free to scroll.
        if (offset <= 0 || offset >= last * height) return;
        const position = offset / height;
        const nearest = Math.round(position);
        if (Math.abs(offset - nearest * height) <= 1) return;

        // A short wheel gesture should advance even on a tall screen.
        const origin = Math.round((offset - delta) / height);
        const target = Math.abs(delta) >= 48 && nearest === origin
          ? origin + Math.sign(delta) : nearest;
        goToScene(Math.max(0, Math.min(last, target)));
      }
      function onScroll() {
        schedule();
        if (!("onscrollend" in document)) {
          window.clearTimeout(timer);
          timer = window.setTimeout(settle, 160);
        }
      }
      function update() {
        frame = 0;
        const position = Math.max(0, Math.min(last, -root.getBoundingClientRect().top / sceneHeight()));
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
        button.onclick = () => goToScene(i);
      });
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("scrollend", settle);
      window.addEventListener("resize", schedule);
      dispose = () => {
        cancelAnimationFrame(frame);
        window.clearTimeout(timer);
        window.removeEventListener("scroll", onScroll);
        document.removeEventListener("scrollend", settle);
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

  return { track, drawing };
}
