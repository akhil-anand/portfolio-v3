"use client";

import { useEffect, useRef, useState } from "react";
import {
  Activity, ArrowLeft, ArrowRight, ArrowUpRight, Box, ChevronDown, Code2, Container, Database,
  Download, FileCheck, FlaskConical, GitBranch, Globe, PackageOpen, RotateCw, ShieldCheck, UploadCloud,
} from "lucide-react";
import { categories, github, projects, type Category, type PipelineStage, type Project } from "@/lib/portfolio";

import { ProjectDemo } from "./project-demo";
import { BackendExplorer, Scenario } from "./backend-explorer";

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
    <ul className="grid items-start gap-x-8 md:grid-cols-2">
      {items.map(({ title, repo, tools, description, demo, areas }) => (
        <li key={repo} className="flex flex-wrap items-center justify-between gap-x-3 border-t py-2">
          <div className="min-w-40 flex-1">
            <h3 className="text-base tracking-tight">{title}</h3>
            <p className="mt-1 text-xs text-muted">{tools.join(" · ")}</p>
          </div>
          <div className="flex items-center gap-4">
            {demo && <ProjectDemo title={title} demo={demo} compact />}
            <SourceLink title={title} repo={repo} />
          </div>
          {areas.Backend && areas.Backend !== true && areas.Backend.walkthrough && (
            <details name="backend-demo" className="w-full pb-2">
              <summary className="cursor-pointer py-2 text-sm font-medium text-accent-ink">Try demo</summary>
              <Scenario demo={areas.Backend.walkthrough} />
            </details>
          )}
          {frontend && <p className="mt-1 mb-2 w-full text-sm text-muted">{description}</p>}
        </li>
      ))}
    </ul>
  );
}

function WorkflowGrid({ items }: { items: Project[] }) {
  const [replay, setReplay] = useState(0);
  const groups = new Map<string, {
    stages: PipelineStage[];
    sources: { title: string; repo: string; path: string }[];
  }>();
  for (const project of items) {
    const detail = project.areas["DevOps & CI/CD"];
    if (!detail || detail === true || !detail.pipeline || !detail.path) continue;
    const key = detail.pipeline.join("/");
    const group = groups.get(key) ?? { stages: detail.pipeline, sources: [] };
    group.sources.push({ title: project.title, repo: detail.repo ?? project.repo, path: detail.path });
    groups.set(key, group);
  }

  return (
    <section aria-label="GitHub Actions workflows">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-medium">
          <GitBranch size={18} /> {groups.size} workflows across {items.length} projects
        </p>
        <button type="button" onClick={() => setReplay(n => n + 1)}
          className="flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium hover:bg-surface motion-reduce:hidden">
          <RotateCw size={15} /> Replay flows
        </button>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {Array.from(groups, ([key, { stages, sources }]) => {
          const [title, summary] = workflowCopy[key] ?? [stages.join(" → "), "GitHub Actions workflow"];
          return (
            <article key={key} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-page text-ink">
              <div className="px-4 pt-5 sm:px-6">
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{summary}</p>
              </div>
              <ol key={replay} aria-label={title} className="workflow-flow mx-2 my-5 flex rounded-xl bg-surface/60 py-5 sm:mx-6">
                {stages.map((stage, i) => {
                  const Icon = stageIcons[stage];
                  return (
                    <li key={stage} style={{ animationDelay: i * 650 + "ms" }}
                      className="relative flex flex-1 flex-col items-center gap-2 text-xs font-medium text-muted sm:text-sm">
                      <span className="relative z-10 grid size-10 place-items-center rounded-full border bg-page text-ink">
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      {stage}
                    </li>
                  );
                })}
              </ol>
              <div className="mt-auto border-t px-4 py-3 sm:px-6">
                <p className="text-xs font-medium text-muted">View workflow on GitHub</p>
                <div className="flex flex-wrap gap-x-5">
                  {sources.map(source => <SourceLink key={source.repo} {...source} label={source.title} />)}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

const workflowCopy: Record<string, [string, string]> = {
  "Install/Lint/Build": ["Next.js build checks", "Install locked dependencies, lint the app and verify the production build."],
  "Install/Test/Export/Pages": ["GitHub Pages deployment", "Test project permissions, export the static site and deploy it to GitHub Pages."],
  "Lint/Test/Audit/Docker/GHCR": ["API checks and release", "Run tests and dependency audits before building and publishing the container image."],
  "Docker/Health/GHCR": ["Container publishing", "Build the Docker image and check its health before pushing it to GitHub Container Registry."],
};

function ProjectRow({ project, filter }: { project: Project; filter: Filter }) {
  const area = filter === "All" ? undefined : project.areas[filter];
  const detail = area === true ? undefined : area;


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
    <div className="grid grid-cols-1 overflow-hidden rounded-2xl border lg:grid-cols-[16rem_minmax(0,1fr)]">
      <div className="bg-surface p-3 lg:hidden">
        <select aria-label="Select a schema" value={selected} onChange={event => setSelected(Number(event.target.value))}
          className="min-h-11 w-full rounded-lg bg-page px-3">
          {items.map((item, index) => <option key={item.repo} value={index}>{item.title}</option>)}
        </select>
      </div>
      <div role="group" aria-label="Select a schema" className="hidden content-start gap-1 border-r bg-surface p-3 lg:grid">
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
                      <dd className="wrap-anywhere">{columns}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
          ))}
        </div>
        {detail.schema.length > 1 && <p className="mb-2 text-xs text-muted">PK = primary key · FK = foreign key</p>}
        <p className="text-sm leading-relaxed">{detail.description}</p>
        {detail.redis && (
          <section className="mt-5 rounded-xl bg-surface/60 p-4">
            <div className="flex flex-wrap items-center justify-between gap-x-3">
              <h4 className="font-semibold">{detail.redis.title}</h4>
              <SourceLink title={project.title} repo={project.repo} path={detail.redis.path} label="View Redis code" />
            </div>
            <dl className="my-3 grid gap-2 text-sm">
              {detail.redis.entries.map(([label, value]) => (
                <div key={label} className="grid gap-1 @sm:grid-cols-[9rem_1fr]">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-mono text-xs leading-5 wrap-anywhere">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm leading-relaxed">{detail.redis.description}</p>
          </section>
        )}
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
        filter === "DevOps & CI/CD" ? <WorkflowGrid items={rows} /> :
        filter === "Database Design" ? <SchemaExplorer items={rows} /> : (
        <div className={filter === "System Design" ? "grid gap-4 md:grid-cols-2" : "contents"}>
          {rows.map(project => <ProjectRow key={project.repo} project={project} filter={filter} />)}
        </div>
      )}
    </section>
  );
}
