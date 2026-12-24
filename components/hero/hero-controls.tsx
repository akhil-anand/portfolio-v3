import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scenes } from "./scenes";

export function HeroControls() {
  return (
    <div className="story-footer">
      <Button asChild className="gap-4 rounded-full bg-ink px-5 text-sm font-medium text-page hover:bg-orange-700 hover:text-white">
        <a href="#work" aria-label="View my work">
          <span className="hidden sm:inline">View my work</span>
          <span className="sm:hidden">Work</span>
          <ArrowDown />
        </a>
      </Button>
      <div className="steps">
        <span className="label hidden lg:inline">Scroll to explore ↓</span>
        {scenes.map(({ title, label }, i) => (
          <button key={label} title={title.join(" ")} aria-label={title.join(" ")} type="button">
            {String(i + 1).padStart(2, "0")}
          </button>
        ))}
      </div>
    </div>
  );
}

