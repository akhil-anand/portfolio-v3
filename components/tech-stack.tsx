import { ChevronDown } from "lucide-react";
import { stack } from "@/lib/portfolio";

const proficiency = ["Beginner", "Familiar", "Intermediate", "Advanced", "Expert"];

function StackGroup({ group }: { group: (typeof stack)[number] }) {
  const [category, ...tools] = group;
  return (
    <details open data-stack={category} className="group border-t">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink [&::-webkit-details-marker]:hidden">
        <span className="text-xl font-semibold tracking-tight">{category}</span>
        <span className="font-mono text-xs text-muted">{String(tools.length).padStart(2, "0")}</span>
        <ChevronDown size={16} aria-hidden="true" className="ml-auto -rotate-90 text-muted motion-safe:transition-transform group-open:rotate-0" />
      </summary>
      <ul aria-label={category} className="grid gap-x-6 pb-5 text-sm xl:grid-cols-2">
        {tools.map(({ name, icon: Icon, color, rating }) => {
          const label = (
            <>
              <Icon aria-hidden="true" className="size-[18px] shrink-0 saturate-75" style={{ color }} />
              <span>{name}</span>
            </>
          );
          if (rating === null) return <li key={name} className="flex min-h-9 items-center gap-2">{label}</li>;
          return (
            <li key={name}>
              <details name="skill-level" className="group/skill">
                <summary className="-mx-1.5 flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg px-1.5 hover:bg-surface focus-visible:outline-accent-ink group-open/skill:bg-surface md:min-h-9 [&::-webkit-details-marker]:hidden">
                  {label}
                  <span role="img" aria-label={`Proficiency ${rating} out of 5`} className="ml-auto flex shrink-0 gap-1 group-open/skill:hidden">
                    {[1, 2, 3, 4, 5].map(level => (
                      <span key={level} className="skill-dot size-2 rounded-full motion-safe:transition-transform motion-safe:group-hover/skill:scale-125"
                        data-filled={level <= rating} style={{ backgroundPosition: `${(level - 1) * 25}% center` }} />
                    ))}
                  </span>
                  <span className="ml-auto hidden min-w-14 text-right text-xs font-semibold group-open/skill:inline">
                    {proficiency[rating - 1]}
                  </span>
                </summary>
              </details>
            </li>
          );
        })}
      </ul>
    </details>
  );
}

export function TechStack() {
  const middle = Math.ceil(stack.length / 2);
  return (
    <section id="stack" className="border-t py-10 md:py-12">
      <h2 className="mb-6">Tech stack</h2>
      <div className="grid items-start gap-x-8 md:grid-cols-2 lg:gap-x-12 xl:gap-x-20">
        {[stack.slice(0, middle), stack.slice(middle)].map(column => (
          <div key={column[0][0]}>
            {column.map(group => <StackGroup key={group[0]} group={group} />)}
          </div>
        ))}
      </div>
    </section>
  );
}
