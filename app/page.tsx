import { ArrowUp, ArrowUpRight, Asterisk } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Art } from "./art";

const github = "https://github.com/akhil-anand";
const email = "akhilanand.ak01@gmail.com";
const projects = [
  ["SplitTrip", "SplitTrip-test", "A shared travel ledger that splits expenses down to the last cent.", "Next.js · TypeScript", true],
  ["Studio Desk", "Freelancer-Client-Portal-Test", "A client portal for reviewing milestones, deliverables and feedback in one place.", "React · Redux Toolkit", true],
  ["Authentication Service", "Authentication-Service-ExpressJS", "Sign out on one device while keeping your other sessions active.", "Express · Docker", false],
  ["Bookmark Manager", "Bookmark-Manager-NestJS", "Organize bookmarks with searchable tags. A database constraint prevents duplicate tags on each link.", "NestJS · SQLite", false],
  ["File Upload Service", "File-Upload-NodeJs", "Streams uploads to private storage so memory use stays bounded as files grow.", "Node.js", false],
  ["Recipe Book", "recipe-book", "A recipe collection backed by a document database and an Express API.", "React · Redux · MongoDB", false],
] as const;
const stack = [
  ["Frontend", "React", "Angular", "Next.js", "React Native", "TypeScript", "JavaScript", "Redux", "Tailwind CSS", "shadcn/ui", "Anime.js"],
  ["Backend", "Node.js", "Express", "NestJS", "Microservices", "REST APIs"],
  ["Data & search", "MongoDB", "PostgreSQL", "Microsoft SQL Server", "Elasticsearch", "SQLite", "Mongoose"],
  ["Event messaging", "Apache Kafka"],
  ["Design patterns", "Facade", "Repository"],
  ["DevOps", "CI/CD", "GitHub Actions", "Docker", "AWS", "On-premises deployments"],
];

export default function Home() {
  return <main id="top" className="mx-auto w-[89%] max-w-[1440px]">
    <Art>
    <header className="flex h-20 items-center justify-between border-b md:h-24">
      <a href="#top" aria-label="Akhil Anand home" className="flex items-center text-2xl font-bold tracking-[-.08em]"><Asterisk className="mr-1 size-8 text-orange-600" strokeWidth={3}/>AA</a>
      <nav className="flex items-center gap-4 text-sm font-medium sm:gap-10">
        <a href="#work">Work</a><a href="#stack">Stack</a>
        <a className="hidden sm:inline" href={github}>GitHub ↗</a>
        <Button asChild className="rounded-full border-black px-4 text-sm font-medium hover:bg-black hover:text-white"><a href="#contact">Let’s talk <ArrowUpRight/></a></Button>
      </nav>
    </header>
    </Art>
    <section id="work" className="border-t py-16">
      <h2>Selected work <sup>06</sup></h2>
      {projects.map(([title, repo, description, tools, demo], i) =>
        <article key={repo} className="grid items-center gap-4 border-t py-9 md:grid-cols-[4%_33%_1fr_auto]">
          <span className="label">0{i+1}</span>
          <div><h3>{title}</h3><p className="mt-2 text-sm">{tools}</p></div>
          <p className="max-w-md text-neutral-600 md:pr-8">{description}</p>
          <div className="flex gap-5 text-sm font-medium">
            {demo && <a href={`https://akhil-anand.github.io/${repo}/`}>Live demo ↗</a>}
            <a href={`${github}/${repo}`} aria-label={title+" source code"}>Code ↗</a>
          </div>
        </article>)}
    </section>
    <section id="stack" className="border-t py-16">
      <h2>Tech stack</h2>
      {stack.map(([category,...tools]) => <div key={category} className="grid gap-4 border-t py-7 md:grid-cols-[30%_1fr]">
        <h3>{category}</h3><ul className="flex flex-wrap gap-2">{tools.map(tool => <li key={tool} className="rounded-full border px-4 py-2">{tool}</li>)}</ul>
      </div>)}
    </section>
    <footer id="contact" className="border-t py-16">
      <h2>Let’s talk<span className="text-orange-600">.</span></h2>
      <a className="text-[clamp(1rem,4vw,4rem)] tracking-tight underline underline-offset-8" href={"mailto:"+email}>{email} ↗</a>
      <div className="mt-24 flex justify-between border-t pt-6"><a href={github}>GitHub ↗</a><a href="#top" className="flex gap-2">Back to top <ArrowUp/></a></div>
    </footer>
  </main>;
}
