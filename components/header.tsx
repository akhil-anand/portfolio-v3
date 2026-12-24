import { ArrowUpRight, Asterisk } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeMenu } from "./theme-menu";
import { github } from "@/lib/portfolio";

export function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b md:h-24">
      <a href="#top" aria-label="Akhil Anand home" className="flex items-center text-2xl font-bold tracking-[-.08em]"><Asterisk className="mr-1 size-8 text-orange-600" strokeWidth={3}/>AA</a>
      <nav className="flex items-center gap-3 text-sm font-medium sm:gap-5 lg:gap-9">
        <a href="#work">Work</a><a href="#stack">Stack</a>
        <a className="hidden sm:inline" href={github}>GitHub ↗</a>
        <ThemeMenu />
        <Button asChild className="rounded-full border-ink px-4 text-sm font-medium hover:bg-ink hover:text-page"><a href="#contact">Let’s talk <ArrowUpRight className="hidden min-[400px]:block"/></a></Button>
      </nav>
    </header>
  );
}

