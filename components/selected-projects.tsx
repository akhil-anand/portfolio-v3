import { github, projects } from "@/lib/portfolio";

export function SelectedProjects() {
  return (
    <section id="work" className="border-t py-16">
      <h2>Selected work <sup>{String(projects.length).padStart(2, "0")}</sup></h2>
      {projects.map(([title, repo, description, tools, demo], i) =>
        <article key={repo} className="grid items-center gap-4 border-t py-9 md:grid-cols-[4%_33%_1fr_auto]">
          <span className="label">{String(i + 1).padStart(2, "0")}</span>
          <div><h3>{title}</h3><p className="mt-2 text-sm">{tools}</p></div>
          <p className="max-w-md text-neutral-600 md:pr-8">{description}</p>
          <div className="flex gap-5 text-sm font-medium">
            {demo && <a href={`https://akhil-anand.github.io/${repo}/`}>Live demo ↗</a>}
            <a href={`${github}/${repo}`} aria-label={title+" source code"}>Code ↗</a>
          </div>
        </article>)}
    </section>
  );
}
