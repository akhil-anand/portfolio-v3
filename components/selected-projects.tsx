"use client";

import { useEffect, useRef, useState } from "react";
import {
  Activity, ArrowLeft, ArrowRight, ArrowUpRight, Box, ChevronDown, Code2, Container, Database,
  Download, FileCheck, FlaskConical, GitBranch, Globe, PackageOpen, ShieldCheck, UploadCloud,
} from "lucide-react";
import { categories, github, projects, type Category, type PipelineStage, type Project } from "@/lib/portfolio";

import { ProjectDemo } from "./project-demo";
import { BackendExplorer } from "./backend-explorer";

const stageIcons = {
  Install: Download, Lint: FileCheck, Build: Box, Test: FlaskConical,
  Export: PackageOpen, Pages: Globe, Docker: Container, Health: Activity,
  GHCR: UploadCloud, Audit: ShieldCheck,
} satisfies Record<PipelineStage, typeof Box>;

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
    <article className="flex min-w-0 snap-start flex-col even:[&>button]:bg-lilac">
      <ProjectDemo title={title} demo={demo} />
      <div className="mt-4 grid gap-2">
        <h3 className="text-2xl">{title}</h3>
        <ul className="flex flex-wrap gap-1.5">
          {tools.map(tool => <li className="rounded-full border px-3 py-1 text-xs" key={tool}>{tool}</li>)}
        </ul>
      </div>
      <p className="my-3 text-sm leading-relaxed text-muted">{description}</p>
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

function ProjectCarousel({ items }: { items: Project[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [columns, setColumns] = useState(3);
  const [range, setRange] = useState({ start: 0, end: 1 });

  useEffect(() => {
    const rail = track.current!;
    const card = rail.children[0];
    function update() {
      const width = card.getBoundingClientRect().width;
      if (!width) return;
      const gap = parseFloat(getComputedStyle(rail).columnGap);
      const count = Math.round((rail.clientWidth + gap) / (width + gap));
      const start = Math.max(0, Math.min(items.length - count, Math.round(rail.scrollLeft / (width + gap))));
      const end = Math.min(items.length, start + count);
      setRange(prev => prev.start === start && prev.end === end ? prev : { start, end });
    }
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    observer.observe(card);
    rail.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", update);
    };
  }, [items.length]);

  function move(direction: number) {
    const rail = track.current!;
    const target = rail.children[range.start + direction];
    if (target) rail.scrollTo({ left: target.getBoundingClientRect().left - rail.getBoundingClientRect().left + rail.scrollLeft });
  }

  const control = "grid size-11 cursor-pointer place-items-center rounded-full border enabled:hover:border-orange-600 enabled:hover:text-accent-ink disabled:cursor-default disabled:opacity-35";
  return (
    <section aria-label="Frontend projects" aria-roledescription="carousel">
      <div className="mb-3 flex items-center gap-2">
        <p className="label mr-auto">Frontend</p>
        <div role="group" aria-label="Cards per view" className="mr-4 hidden items-center gap-1 md:flex">
          <span className="mr-2 text-sm text-muted">Cards per view</span>
          {[1, 2, 3].map(count => (
            <button key={count} type="button" aria-label={`Show ${count} ${count === 1 ? "card" : "cards"} per view`}
              aria-pressed={range.end - range.start === count}
              onClick={() => setColumns(count)}
              className="size-10 cursor-pointer rounded-full border font-mono text-sm hover:border-orange-600 aria-pressed:bg-ink aria-pressed:text-page last:hidden lg:last:block">
              {count}
            </button>
          ))}
        </div>
        <span aria-live="polite" aria-atomic="true" className="mr-2 font-mono text-sm text-muted">
          {range.start + 1}{range.end > range.start + 1 && `–${range.end}`} / {items.length}
        </span>
        <button type="button" className={control} aria-label="Previous project" disabled={!range.start} onClick={() => move(-1)}>
          <ArrowLeft size={19} />
        </button>
        <button type="button" className={control} aria-label="Next project" disabled={range.end === items.length} onClick={() => move(1)}>
          <ArrowRight size={19} />
        </button>
      </div>
      <div ref={track} tabIndex={0} role="group" aria-label="Project slides"
        onKeyDown={event => {
          if (event.target !== event.currentTarget || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
        className={`grid auto-cols-[100%] grid-flow-col snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain py-2 motion-safe:scroll-smooth [scrollbar-width:none] [&_a]:focus-visible:outline-offset-[-2px] [&_button]:focus-visible:outline-offset-[-3px] ${columns >= 2 ? "md:auto-cols-[calc((100%-1.5rem)/2)]" : ""} ${columns === 3 ? "lg:auto-cols-[calc((100%-3rem)/3)]" : ""} ${columns === 1 ? "mx-auto max-w-2xl" : ""}`}>
        {items.map(project => <ProjectCard key={project.repo} project={project} />)}
      </div>
      <div aria-hidden="true" className="mt-4 h-1 overflow-hidden rounded-full bg-surface">
        <div className="h-full rounded-full bg-orange-600 motion-safe:transition-transform motion-safe:duration-300"
          style={{ width: `${100 * (range.end - range.start) / items.length}%`, transform: `translateX(${100 * range.start / (range.end - range.start)}%)` }} />
      </div>
    </section>
  );
}

function ProjectDirectory({ items, frontend = false }: { items: Project[]; frontend?: boolean }) {
  return (
    <ul className="grid gap-x-8 md:grid-cols-2">
      {items.map(({ title, repo, tools, description, demo }) => (
        <li key={repo} className="flex flex-wrap items-center justify-between gap-x-3 border-t py-2">
          <div className="min-w-40 flex-1">
            <h3 className="text-base tracking-tight">{title}</h3>
            <p className="mt-1 text-xs text-muted">{tools.join(" · ")}</p>
          </div>
          <div className="flex items-center gap-4">
            {demo && <ProjectDemo title={title} demo={demo} compact />}
            <SourceLink title={title} repo={repo} />
          </div>
          {frontend && <p className="mt-1 mb-2 w-full text-sm text-muted">{description}</p>}
        </li>
      ))}
    </ul>
  );
}

function ProjectRow({ project, filter }: { project: Project; filter: Filter }) {
  const area = filter === "All" ? undefined : project.areas[filter];
  const detail = area === true ? undefined : area;

  if (filter === "DevOps & CI/CD" && detail?.pipeline) {
    return (
      <article className="grid items-center gap-4 border-t py-5 last:border-b lg:grid-cols-[30%_1fr_auto]">
        <div>
          <h3 className="text-xl">{project.title}</h3>
          <p className="mt-1 text-xs text-muted">{detail.tools}</p>
        </div>
        <ol aria-label={`${project.title} pipeline`} className="flex">
          {detail.pipeline.map(stage => {
            const Icon = stageIcons[stage];
            return (
              <li key={stage} className="group/stage relative flex flex-1 flex-col items-center gap-1.5 text-xs font-medium before:absolute before:inset-x-0 before:top-5 before:border-t-2 first:before:left-1/2 last:before:right-1/2">
                <span className="relative grid size-10 place-items-center rounded-full border bg-page group-first/stage:bg-lilac group-last/stage:bg-mint">
                  <Icon size={18} aria-hidden="true" />
                </span>
                {stage}
              </li>
            );
          })}
        </ol>
        <SourceLink title={project.title} repo={project.repo} path={detail.path} label={fileLabels[filter]} />
        <p className="text-sm text-muted lg:col-span-full">{detail.description}</p>
      </article>
    );
  }

  if (filter === "System Design" && detail?.flow) {
    return (
      <a
        href={`${github}/${detail.repo ?? project.repo}/blob/HEAD/${detail.path}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} · View design code on GitHub`}
        className="group flex flex-col gap-4 rounded-2xl border p-5 transition-colors hover:border-orange-600 hover:text-ink sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-2xl">{project.title}</h3>
          <ArrowUpRight className="shrink-0 text-accent-ink motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <ol className="flex items-center justify-center gap-2 rounded-xl bg-surface px-2 py-4 text-center text-xs font-medium sm:text-sm">
          {detail.flow.map((step, index) => (
            <li key={step} className="flex items-center gap-2">
              {index > 0 && <ArrowRight size={15} className="shrink-0 text-muted" />}
              <span className={index === 1 ? "rounded-lg bg-page px-2 py-1.5 text-accent-ink" : ""}>{step}</span>
            </li>
          ))}
        </ol>
        <p className="text-sm leading-relaxed text-muted">{detail.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-muted">{detail.tools}</span>
          <span className="inline-flex items-center gap-1 font-medium"><Code2 size={15} /> View code</span>
        </div>
      </a>
    );
  }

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

function SchemaExplorer({ items }: { items: Project[] }) {
  const [selected, setSelected] = useState(0);
  const project = items[selected];
  const detail = project.areas["Database Design"];
  if (!detail || detail === true || !detail.schema) return null;

  return (
    <div className="grid overflow-hidden rounded-2xl border lg:grid-cols-[15rem_1fr]">
      <div role="group" aria-label="Select a schema" className="flex flex-wrap content-start gap-1 border-b bg-surface p-3 lg:flex-col lg:border-r lg:border-b-0">
        {items.map((item, index) => (
          <button key={item.repo} type="button" aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 text-left text-sm font-medium hover:text-accent-ink focus-visible:outline-accent-ink aria-pressed:bg-page aria-pressed:text-accent-ink lg:w-full">
            <Database size={15} className="shrink-0" /> {item.title}
          </button>
        ))}
      </div>
      <article aria-live="polite" className="@container min-w-0 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-2xl">{project.title}</h3>
            <p className="mt-1 text-sm text-muted">{detail.tools}</p>
          </div>
          <SourceLink title={project.title} repo={detail.repo ?? project.repo} path={detail.path} label="View schema" />
        </div>
        <div className="my-5 flex flex-col items-center justify-center rounded-xl border bg-[radial-gradient(var(--color-surface)_1px,transparent_1px)] bg-size-[14px_14px] p-4 @min-[42rem]:flex-row">
          {detail.schema.map(({ name, relation, fields }) => (
            <div key={name} className="contents">
              {relation && (
                <span className="flex h-12 flex-col items-center justify-center text-xs whitespace-nowrap text-muted before:h-full before:border-l after:h-full after:border-l @min-[42rem]:h-auto @min-[42rem]:w-20 @min-[42rem]:before:hidden @min-[42rem]:after:w-full @min-[42rem]:after:border-t">
                  <span className="@min-[42rem]:hidden">{relation.replace("→", "↓")}</span>
                  <span className="hidden @min-[42rem]:inline">{relation}</span>
                </span>
              )}
              <section className="w-full max-w-72 overflow-hidden rounded-lg border bg-page shadow-sm @min-[42rem]:flex-1">
                <h4 className="bg-surface px-3 py-2 font-mono text-sm font-semibold">{name}</h4>
                <dl className="divide-y">
                  {fields.map(([key, columns]) => (
                    <div key={key + columns} className="flex items-start gap-2 px-3 py-2 font-mono text-xs">
                      <dt className={`rounded px-1 ${key === "PK" ? "bg-mint" : key === "FK" ? "bg-lilac" : "bg-surface"}`}>{key}</dt>
                      <dd>{columns}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
          ))}
        </div>
        {detail.schema.length > 1 && <p className="mb-2 text-xs text-muted">PK = primary key · FK = foreign key</p>}
        <p className="text-sm leading-relaxed">{detail.description}</p>
      </article>
    </div>
  );
}

function matchingProjects(filter: Filter) {
  return projects.filter(project => filter === "All" || project.areas[filter]);
}

export function SelectedProjects() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = matchingProjects(filter);
  const featured = visible.filter(project => project.demo?.image && (filter === "All" || project.areas[filter] === true));
  const rows = visible.filter(project => !featured.includes(project));

  return (
    <section id="work" className="border-t py-16">
      <h2 className="mb-7">Featured projects <sup>{String(visible.length).padStart(2, "0")}</sup></h2>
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
      {featured.length > 0 && <ProjectCarousel items={featured} />}
      {filter === "DevOps & CI/CD" && (
        <p className="mb-3 flex items-center gap-2 text-sm text-muted">
          <GitBranch size={16} /> Workflow stages on <code className="rounded bg-surface px-2 py-1">main</code>
        </p>
      )}
      {filter === "All" ? (
        <details className="group mt-8 border-y">
          <summary className="flex cursor-pointer list-none items-center gap-3 py-4 hover:text-accent-ink [&::-webkit-details-marker]:hidden">
            <span className="label">More projects</span>
            <span className="rounded-full bg-surface px-2 font-mono text-xs">{rows.length}</span>
            <ChevronDown size={18} className="ml-auto motion-safe:transition-transform group-open:rotate-180" />
          </summary>
          <ProjectDirectory items={rows} />
        </details>
      ) : filter === "Frontend" ? rows.length > 0 && (
        <div className="mt-8">
          <p className="label mb-3">More frontend projects</p>
          <ProjectDirectory items={rows} frontend />
        </div>
      ) : filter === "Backend" ? <BackendExplorer items={rows} /> :
        filter === "Database Design" ? <SchemaExplorer items={rows} /> : (
        <div className={filter === "System Design" ? "grid gap-4 md:grid-cols-2" : "contents"}>
          {rows.map(project => <ProjectRow key={project.repo} project={project} filter={filter} />)}
        </div>
      )}
    </section>
  );
}
