import { useState } from "react";
import { ArrowUpRight, FileCode2, Server } from "lucide-react";
import examples from "@/lib/api-examples.json";
import { github, type Project } from "@/lib/portfolio";

type Endpoint = {
  method: string;
  url: string;
  request: unknown;
  response: unknown;
  status: number;
  path: string;
  line: number;
  code: string;
};

const endpoints: Record<string, Endpoint[]> = examples;
const views = ["Request", "Response", "Code"] as const;
type View = typeof views[number];

function preview(endpoint: Endpoint, view: View) {
  const { method, url, request, response, status, code } = endpoint;
  if (view === "Code") return code;
  if (view === "Response") {
    if (status === 204) return "204 No Content";
    return `${status} ${status === 201 ? "Created" : "OK"}\n\n${JSON.stringify(response, null, 2)}`;
  }
  const route = url.replace(":id", "9fa10794-f123-42ac-81fa-103a882ea422");
  const first = method + " " + route;
  if (!request) return first;
  if (typeof request === "string") return first + "\n" + request;
  return first + "\nContent-Type: application/json\n\n" + JSON.stringify(request, null, 2);
}

function highlight(line: string) {
  const tokens = line.split(/("(?:\\.|[^"\\])*"|'[^']*'|\b(?:return|async|await|function|const|if|throw|new|true|false|null|\d+)\b)/g);
  return tokens.map((token, index) => {
    if (index % 2 === 0) return token;
    const color = tokens[index + 1]?.startsWith(":") ? "text-sky-300"
      : /^["']/.test(token) ? "text-emerald-300" : "text-orange-300";
    return <span key={index} className={color}>{token}</span>;
  });
}

function EndpointViewer({ routes, repo }: { routes: Endpoint[]; repo: string }) {
  const [selected, setSelected] = useState(0);
  const [view, setView] = useState<View>("Request");
  const endpoint = routes[selected];
  const { path, line, code } = endpoint;
  const lines = preview(endpoint, view).split("\n");
  const end = line + code.split("\n").length - 1;
  const source = `${github}/${repo}/blob/HEAD/${path}#L${line}-L${end}`;

  return (
    <>
      <div role="group" aria-label="Choose endpoint" className="my-5 flex flex-wrap gap-2">
        {routes.map(({ method, url }, index) => (
          <button key={method + url} type="button" aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            className="flex min-h-11 max-w-full cursor-pointer items-center gap-2 rounded-lg border px-3 font-mono text-xs hover:border-orange-600 aria-pressed:border-ink aria-pressed:bg-surface">
            <span className={`rounded px-1.5 py-0.5 font-semibold ${method === "GET" ? "bg-mint" : method === "POST" ? "bg-lilac" : "text-accent-ink"}`}>{method}</span>
            <span className="break-all text-left">{url}</span>
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-xl bg-[#17191f] text-white">
        <div role="group" aria-label="Preview" className="flex flex-wrap border-b border-white/15 px-2">
          {views.map(option => (
            <button key={option} type="button" onClick={() => setView(option)} aria-pressed={view === option}
              className="min-h-11 cursor-pointer border-b-2 border-transparent px-2 text-sm text-zinc-300 hover:text-white aria-pressed:border-orange-500 aria-pressed:text-white sm:px-4">
              {option}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 px-4 pt-3 font-mono text-xs text-zinc-400">
          <FileCode2 size={15} className="shrink-0" />
          <span className="break-all">{view === "Code" ? path : "Example " + view.toLowerCase()}</span>
        </div>
        <pre key={selected + view} tabIndex={0} aria-label={view + " for " + endpoint.url}
          className="h-64 overflow-auto py-4 pr-4 text-xs leading-6 focus-visible:outline-offset-[-2px] sm:text-sm">
          <code>{lines.map((text, i) => (
            <span key={i} className="block min-w-max">
              <span aria-hidden="true" className="mr-4 inline-block w-10 text-right text-zinc-400 select-none">{(view === "Code" ? line : 1) + i}</span>
              {highlight(text)}
            </span>
          ))}</code>
        </pre>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="text-muted">Static examples · No requests sent</span>
        <a href={source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 py-2 font-medium">
          View implementation <ArrowUpRight size={16} />
        </a>
      </div>
    </>
  );
}

type Walkthrough = NonNullable<Exclude<Project["areas"]["Backend"], true | undefined>["walkthrough"]>;

export function Scenario({ demo }: { demo: Walkthrough }) {
  const [index, setIndex] = useState(0);
  const { route, metrics, steps } = demo;
  const [, outcome, values] = steps[index];
  const last = index === steps.length - 1;
  return (
    <section aria-label={route + " simulation"} className="mt-5 rounded-xl border p-3 sm:p-5">
      <p className="mb-2 text-xs text-muted">Guided simulation · No requests sent</p>
      <code className="break-all text-sm">{route}</code>
      <div role="group" aria-label="Simulation steps" className="my-4 flex flex-wrap gap-2">
        {steps.map(([action], i) => (
          <button type="button" key={action} aria-pressed={i === index} onClick={() => setIndex(i)}
            className="min-h-10 cursor-pointer rounded-lg border px-3 text-sm hover:border-orange-600 aria-pressed:bg-ink aria-pressed:text-page">
            {i + 1}. {action}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <dl className="grid grid-cols-3 gap-2 rounded-xl bg-[#17191f] px-2 py-5 text-center text-white">
          {metrics.map((label, i) => (
            <div key={label}>
              <dt className="text-xs text-zinc-300">{label}</dt>
              <dd className="mt-2 text-sm font-semibold tabular-nums text-emerald-300 sm:text-lg">{values[i]}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 min-h-16 text-sm leading-relaxed">{outcome}</p>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-xs text-muted">Step {index + 1} of {steps.length}</span>
        <button type="button" onClick={() => setIndex(last ? 0 : index + 1)}
          className="min-h-11 cursor-pointer rounded-full bg-ink px-4 text-sm font-medium text-page">
          {last ? "Replay" : "Next · " + steps[index + 1][0]}
        </button>
      </div>
    </section>
  );
}

export function BackendExplorer({ items }: { items: Project[] }) {
  const [selected, setSelected] = useState(0);
  const project = items[selected];
  const detail = project.areas.Backend;
  if (!detail || detail === true) return null;
  const repo = detail.repo ?? project.repo;
  const routes = endpoints[repo];

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-2xl border lg:grid-cols-[16rem_minmax(0,1fr)]">
      <div className="bg-surface p-3">
        <select aria-label="Backend project" value={selected} onChange={e => setSelected(Number(e.target.value))}
          className="min-h-11 w-full rounded-lg bg-page px-3 lg:hidden">
          {items.map((item, index) => <option key={item.repo} value={index}>{item.title}</option>)}
        </select>
        <div role="group" aria-label="Backend projects" className="hidden max-h-[36rem] gap-1 overflow-y-auto lg:grid">
          {items.map((item, index) => (
            <button key={item.repo} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 text-left text-sm font-medium hover:text-accent-ink aria-pressed:bg-page aria-pressed:text-accent-ink">
              <Server size={15} className="shrink-0" /> {item.title}
            </button>
          ))}
        </div>
      </div>
      <article className="min-w-0 p-4 sm:p-6">
        <h3 className="text-2xl">{project.title}</h3>
        <p className="mt-1 text-sm text-muted">{detail.tools ?? project.tools.join(" · ")}</p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed">
          {detail.description}{" "}
          {detail.path && (
            <a className="underline underline-offset-4" href={`${github}/${repo}/blob/HEAD/${detail.path}`}
              target="_blank" rel="noopener noreferrer">View module</a>
          )}
        </p>
        {detail.walkthrough ? <Scenario key={repo} demo={detail.walkthrough} /> :
          routes?.length ? <EndpointViewer key={repo} routes={routes} repo={repo} /> : (
          <a href={`${github}/${repo}`} target="_blank" rel="noopener noreferrer">View repository</a>
        )}
      </article>
    </div>
  );
}
