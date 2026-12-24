import { stack } from "@/lib/portfolio";

export function TechStack() {
  return (
    <section id="stack" className="border-t py-16">
      <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
        <h2 className="mb-0">Tech stack</h2>
        <label className="flex cursor-pointer items-center gap-2 py-2 text-sm font-medium">
          <input type="checkbox" defaultChecked className="size-4 cursor-pointer accent-orange-600" />
          Show icons
        </label>
      </div>
      {stack.map(([category, ...tools]) => (
        <div key={category} className="grid gap-4 border-t py-7 md:grid-cols-[30%_1fr]">
          <h3>{category}</h3>
          <ul className="flex flex-wrap gap-2">
            {tools.map(({ name, icon: Icon }) => (
              <li key={name} className="inline-flex items-center gap-2 rounded-full border px-4 py-2">
                {Icon && <Icon aria-hidden="true" className="size-5 shrink-0" />}
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
