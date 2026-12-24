import { ArrowUpRight, Asterisk } from "lucide-react";
import { Button } from "@/components/ui/button";
import { github } from "@/lib/portfolio";

export function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b md:h-24">
      <a href="#top" aria-label="Akhil Anand home" className="flex items-center text-2xl font-bold tracking-[-.08em]"><Asterisk className="mr-1 size-8 text-orange-600" strokeWidth={3}/>AA</a>
      <nav className="flex items-center gap-4 text-sm font-medium sm:gap-10">
        <a href="#work">Work</a><a href="#stack">Stack</a>
        <a className="hidden sm:inline" href={github}>GitHub ↗</a>
        <Button asChild className="rounded-full border-black px-4 text-sm font-medium hover:bg-black hover:text-white"><a href="#contact">Let’s talk <ArrowUpRight/></a></Button>
      </nav>
    </header>
  );
}
