import { ArrowUpRight, Code2 } from "lucide-react";
import { github, projects } from "@/lib/portfolio";
import { ProjectDemo } from "./project-demo";

type Project = (typeof projects)[number];

function SourceLink({ project }: { project: Project }) {
  return (
    <a
      href={`${github}/${project.repo}`}
      aria-label={`${project.title} source code on GitHub`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 py-2 text-sm font-medium"
    >
      <Code2 size={17} /> Source <ArrowUpRight size={15} />
    </a>
  );
}

export function SelectedProjects() {
  return (
    <section id="work" className="border-t py-16">
      <h2>Selected work <sup>{String(projects.length).padStart(2, "0")}</sup></h2>
      <div className="grid gap-12 md:grid-cols-2 md:gap-8">
        {projects.map(project => "demo" in project && (
          <article key={project.repo} className="flex flex-col even:[&>button]:bg-[#e6e1f2]">
            <ProjectDemo title={project.title} demo={project.demo} />
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <h3>{project.title}</h3>
              <ul className="flex flex-wrap gap-1.5">
                {project.tools.map(tool => <li className="rounded-full border px-3 py-1 text-xs" key={tool}>{tool}</li>)}
              </ul>
            </div>
            <p className="mt-3 mb-4 max-w-xl leading-relaxed text-neutral-600">{project.description}</p>
            <div className="mt-auto flex items-center gap-6">
              <a href={project.demo.url} target="_blank" rel="noopener noreferrer"
                aria-label={`Open ${project.title} in a new tab`}
                className="inline-flex items-center gap-1 border-b-2 border-orange-600 py-1 text-sm font-semibold">
                Open app <ArrowUpRight size={16} />
              </a>
              <SourceLink project={project} />
            </div>
          </article>
        ))}
      </div>
      <p className="label mt-16 mb-5">More projects</p>
      {projects.map(project => !("demo" in project) && (
        <article key={project.repo} className="grid items-center gap-3 border-t py-7 md:grid-cols-[34%_1fr_auto] md:gap-6">
          <div>
            <h3 className="text-2xl">{project.title}</h3>
            <p className="mt-2 text-sm">{project.tools.join(" · ")}</p>
          </div>
          <p className="max-w-lg text-neutral-600">{project.description}</p>
          <SourceLink project={project} />
        </article>
      ))}
    </section>
  );
}
