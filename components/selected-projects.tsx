"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, Code2 } from "lucide-react";
import { categories, github, projects, type Category, type Project } from "@/lib/portfolio";
import { ProjectDemo } from "./project-demo";

type Filter = "All" | Category;
const filters: Filter[] = ["All", ...categories];
const fileLabels: Record<Category, string> = {
  Frontend: "View UI",
  Backend: "View code",
  "Database Design": "View schema",
  "DevOps & CI/CD": "View workflow",
  "System Design": "View design code",
  "Design Patterns": "View pattern",
};

function SourceLink({ title, repo, path, label = "Source" }: {
  title: string;
  repo: string;
  path?: string;
  label?: string;
}) {
  return (
    <a
      href={`${github}/${repo}${path ? "/blob/HEAD/" + path : ""}`}
      aria-label={`${title} · ${label} on GitHub`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 py-2 text-sm font-medium"
    >
      <Code2 size={17} className="shrink-0" /> {label} <ArrowUpRight size={15} className="shrink-0" />
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { title, demo, tools, description, repo } = project;
  if (!demo) return null;

  return (
    <article className="flex flex-col even:[&>button]:bg-lilac">
      <ProjectDemo title={title} demo={demo} />
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <h3>{title}</h3>
        <ul className="flex flex-wrap gap-1.5">
          {tools.map(tool => <li className="rounded-full border px-3 py-1 text-xs" key={tool}>{tool}</li>)}
        </ul>
      </div>
      <p className="mt-3 mb-4 max-w-xl leading-relaxed text-muted">{description}</p>
      <div className="mt-auto flex items-center gap-6">
        <a href={demo.url} target="_blank" rel="noopener noreferrer"
          aria-label={`Open ${title} in a new tab`}
          className="inline-flex items-center gap-1 border-b-2 border-orange-600 py-1 text-sm font-semibold">
          Open app <ArrowUpRight size={16} />
        </a>
        <SourceLink title={title} repo={repo} />
      </div>
    </article>
  );
}

function ProjectRow({ project, filter }: { project: Project; filter: Filter }) {
  const area = filter === "All" ? undefined : project.areas[filter];
  const detail = area === true ? undefined : area;

  if (detail?.patterns) {
    const links = Object.entries(detail.patterns);
    const names = links.flatMap(([label]) => label.split(" · "));
    return (
      <details name="project-patterns" className="group border-t last:border-b open:bg-surface/50">
        <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-3 py-3 hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent-ink md:grid-cols-[28%_1fr_auto] [&::-webkit-details-marker]:hidden">
          <span className="font-semibold tracking-tight">{project.title}</span>
          <span className="col-start-1 row-start-2 text-sm text-muted md:col-start-2 md:row-start-1">
            {names.slice(0, 3).join(" · ")}
            {names.length > 3 && (
              <span className="ml-2 rounded-full bg-lilac px-2 py-0.5 text-xs font-medium text-ink">
                +{names.length - 3}
              </span>
            )}
          </span>
          <ChevronDown size={18} className="row-span-2 text-accent-ink motion-safe:transition-transform group-open:rotate-180 md:row-span-1" />
        </summary>
        <div className="grid gap-3 px-3 pb-4 pt-1 md:grid-cols-[40%_1fr] md:gap-8">
          <p className="text-sm leading-relaxed text-muted">{detail.description}</p>
          <ul className="flex flex-wrap gap-x-5">
            {links.map(([label, path]) => (
              <li key={path}>
                <SourceLink title={project.title} repo={project.repo} path={path} label={label} />
              </li>
            ))}
          </ul>
        </div>
      </details>
    );
  }

  return (
    <article className="grid items-center gap-3 border-t py-7 md:grid-cols-[30%_1fr_auto] md:gap-6">
      <div>
        <h3 className="text-2xl">{project.title}</h3>
        <p className="mt-2 text-sm">{detail?.tools ?? project.tools.join(" · ")}</p>
      </div>
      <p className="max-w-lg text-muted">{detail?.description ?? project.description}</p>
      <SourceLink
        title={project.title}
        repo={detail?.repo ?? project.repo}
        path={detail?.path}
        label={detail?.path && filter !== "All" ? fileLabels[filter] : "Source"}
      />
    </article>
  );
}

function matchingProjects(filter: Filter) {
  return projects.filter(project => filter === "All" || project.areas[filter]);
}

export function SelectedProjects() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = matchingProjects(filter);
  const featured = visible.filter(project => project.demo && (filter === "All" || project.areas[filter] === true));
  const rows = visible.filter(project => !featured.includes(project));

  return (
    <section id="work" className="border-t py-16">
      <h2 className="mb-7">Selected work <sup>{String(visible.length).padStart(2, "0")}</sup></h2>
      <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
        {filters.map(option => (
          <button
            key={option}
            type="button"
            aria-pressed={option === filter}
            onClick={() => setFilter(option)}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-3 text-sm font-medium hover:border-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-page sm:px-4"
          >
            {option}
            <span aria-hidden="true" className="font-mono text-xs opacity-75">{matchingProjects(option).length}</span>
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{filter}, {visible.length} projects</p>
      {featured.length > 0 && (
        <div className="grid gap-12 md:grid-cols-2 md:gap-8">
          {featured.map(project => <ProjectCard key={project.repo} project={project} />)}
        </div>
      )}
      {featured.length > 0 && rows.length > 0 && <p className="label mt-16 mb-5">More projects</p>}
      {rows.map(project => <ProjectRow key={project.repo} project={project} filter={filter} />)}
    </section>
  );
}
