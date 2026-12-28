import type { IconType } from "react-icons";
import { SiReact, SiAngular, SiNextdotjs, SiTypescript, SiJavascript, SiRedux, SiTailwindcss, SiShadcnui, SiAnimedotjs, SiNodedotjs, SiExpress, SiNestjs, SiMongodb, SiPostgresql, SiElasticsearch, SiSqlite, SiMongoose, SiRabbitmq, SiGithubactions, SiDocker } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { DiMsqlServer } from "react-icons/di";
import { TbTopologyStar3, TbApi, TbLayersIntersect, TbDatabase, TbGitBranch, TbServer } from "react-icons/tb";

export const github = "https://github.com/akhil-anand";
export const email = "akhilanand.ak01@gmail.com";
export const categories = ["Frontend", "Backend", "Database Design", "DevOps & CI/CD", "System Design", "Design Patterns"] as const;
export type Category = (typeof categories)[number];

type Focus = {
  tools: string;
  description: string;
  path?: string;
  repo?: string;
};

export type Project = {
  title: string;
  repo: string;
  description: string;
  tools: string[];
  demo?: { url: string; image: string; hint: string };
  // true reuses the main project summary for that category.
  areas: Partial<Record<Category, Focus | true>>;
};

export const projects: Project[] = [
  {
    title: "SplitTrip",
    repo: "SplitTrip-test",
    description: "Split group expenses and see who owes whom. Calculating each share in cents keeps the final balance exact.",
    tools: ["Next.js", "TypeScript"],
    areas: {
      "Frontend": true,
      "DevOps & CI/CD": {
        tools: "GitHub Actions",
        description: "Checks the Next.js app on every push to main by installing locked dependencies, running lint and building the app.",
        path: ".github/workflows/pages.yml",
      },
      "System Design": {
        tools: "TypeScript · Shared logic",
        description: "The Next.js app and browser demo share the same expense rules. Integer cents keep the totals consistent across both interfaces.",
        path: "lib/split.ts",
      },
    },
    demo: {
      url: "https://akhil-anand.github.io/SplitTrip-test/",
      image: "/projects/splittrip.jpg",
      hint: "Add a dinner to the Lisbon trip, choose who shared it and check the updated repayments.",
    },
  },
  {
    title: "Studio Desk",
    repo: "Freelancer-Client-Portal-Test",
    description: "Give clients one place to review deliverables, approve milestones and leave feedback on a project.",
    tools: ["React", "Redux Toolkit"],
    areas: {
      "Frontend": true,
      "DevOps & CI/CD": {
        tools: "GitHub Actions · Pages",
        description: "Tests project permissions before exporting the client portal and deploying the static site to GitHub Pages.",
        path: ".github/workflows/deploy-pages.yml",
      },
      "Design Patterns": {
        tools: "Facade",
        description: "Components call one set of project actions to review files, approve milestones and leave feedback. The facade coordinates Redux and browser storage.",
        path: "features/portal/facade.ts",
      },
      "System Design": {
        tools: "React · Facade pattern",
        description: "A facade gives the UI a single set of project actions and keeps Redux and browser storage details out of components.",
        path: "features/portal/facade.ts",
      },
    },
    demo: {
      url: "https://akhil-anand.github.io/Freelancer-Client-Portal-Test/",
      image: "/projects/studio-desk.jpg",
      hint: "Open the Forma project and compare the milestone timeline with its deliverables.",
    },
  },
  {
    title: "Movie Ticket Booking API",
    repo: "Movie-Ticket-Booking-API",
    description: "Schedule screenings, reserve seats and check in guests. When two customers request the same seat, only one booking succeeds.",
    tools: ["NestJS", "Prisma", "PostgreSQL"],
    areas: {
      "Backend": {
        tools: "NestJS · PostgreSQL · Row locks",
        description: "A transaction locks seats in label order. If any seat is taken, the entire request rolls back so the group can choose again.",
        path: "src/modules/repository.js",
      },
      "Database Design": {
        tools: "Prisma · PostgreSQL · Composite keys",
        description: "Each screening has its own seat inventory. A composite foreign key prevents a seat from being assigned to a booking for another screening.",
        path: "prisma/schema.prisma",
      },
      "DevOps & CI/CD": {
        tools: "GitHub Actions · Docker · GHCR",
        description: "Runs booking tests against PostgreSQL and checks the container’s health before publishing the verified image to GitHub Container Registry.",
        path: ".github/workflows/ci.yml",
      },
      "Design Patterns": {
        tools: "Command · State · Strategy",
        description: "Separate access strategies verify guests and account holders. Once a ticket is cancelled or used, its state blocks both the cancellation and check-in commands.",
        path: "src/modules/ticket.js",
      },
      "System Design": {
        tools: "NestJS · Repository pattern · Dependency injection",
        description: "The controller delegates to an injected service that validates requests and checks ticket ownership. The repository handles transactions and locking.",
        path: "src/modules/service.js",
      },
    },
  },
  {
    title: "Authentication Service",
    repo: "Authentication-Service-ExpressJS",
    description: "Sign out on one device while keeping your other sessions active.",
    tools: ["Express", "Docker"],
    areas: {
      "Backend": {
        tools: "Express · SQLite",
        description: "Rotates refresh tokens within a transaction and lets users revoke one session without signing out on other devices.",
        path: "src/modules/auth/auth.repository.js",
      },
      "Database Design": {
        tools: "SQLite · Foreign keys",
        description: "Users own sessions, and sessions own refresh tokens. Cascading deletes remove dependent records. An expiry index helps find stale sessions.",
        path: "src/config/database.js",
      },
      "DevOps & CI/CD": {
        tools: "GitHub Actions · CI",
        description: "Checks documentation, linting, formatting, test coverage and dependencies when the authentication service changes.",
        path: ".github/workflows/ci.yml",
      },
      "System Design": {
        tools: "Express · Session management",
        description: "Each device has its own session. Grouping refresh tokens by session keeps sign-out and token reuse handling scoped to that device.",
        path: "src/modules/auth/auth.service.js",
      },
    },
  },
  {
    title: "Bookmark Manager",
    repo: "Bookmark-Manager-NestJS",
    description: "Organize bookmarks with searchable tags. A database constraint prevents duplicate tags on each link.",
    tools: ["NestJS", "SQLite"],
    areas: {
      "Design Patterns": {
        tools: "Repository · Dependency injection",
        description: "NestJS injects a bookmark repository into the service. The service validates input while the repository handles SQLite queries and tag lookups.",
        path: "src/modules/bookmarks/bookmark.service.ts",
      },
      "Backend": {
        tools: "NestJS · SQLite",
        description: "The bookmark repository handles persistence and tag lookups behind the service layer.",
        path: "src/modules/bookmarks/bookmark.repository.ts",
      },
      "Database Design": {
        tools: "SQLite · Many-to-many",
        description: "A composite primary key prevents duplicate bookmark and tag pairs. A second index speeds up lookups starting with a tag.",
        path: "src/config/database.ts",
      },
      "DevOps & CI/CD": {
        tools: "Docker · GitHub Actions",
        description: "Builds a container image for the bookmark API and publishes it through GitHub Actions.",
        path: ".github/workflows/docker-publish.yml",
      },
    },
  },
  {
    title: "File Upload Service",
    repo: "File-Upload-NodeJs",
    description: "Streams uploads to private storage so memory use stays bounded as files grow.",
    tools: ["Node.js"],
    areas: {
      "Design Patterns": {
        tools: "Facade · Dependency injection",
        description: "The upload service accepts a storage facade that coordinates file streams, metadata and cleanup. Tests can simulate storage failures without writing to disk.",
        path: "src/modules/files/file.storage.js",
      },
      "Backend": {
        tools: "Node.js · File storage",
        description: "Streams uploads into private storage, computes SHA-256 digests and keeps file metadata separate from the contents.",
        path: "src/modules/files/file.storage.js",
      },
      "DevOps & CI/CD": {
        tools: "Docker · GitHub Container Registry",
        description: "Builds and tests the upload service image before publishing it to GitHub Container Registry.",
        path: ".github/workflows/docker-publish.yml",
      },
    },
  },
  {
    title: "Quiz API",
    repo: "Quiz-Application-API",
    description: "Create weighted quizzes, score submissions and keep past results available after a quiz closes.",
    tools: ["NestJS", "SQLite"],
    areas: {
      "Design Patterns": {
        tools: "Command · State",
        description: "Each command checks the quiz state when it runs. A closed quiz rejects new submissions and keeps its original closing time if an admin closes it again.",
        path: "src/modules/quiz/quiz.service.js",
      },
      "Backend": {
        tools: "NestJS · Transactions",
        description: "The repository runs each submission in a transaction so the score and individual answers are saved together.",
        path: "src/modules/quiz/quiz.repository.js",
      },
      "Database Design": {
        tools: "SQLite · Composite keys",
        description: "A composite key allows one answer per question in each attempt. Foreign keys connect answers to their questions and attempts.",
        path: "src/config/database.js",
      },
    },
  },
  {
    title: "URL Shortener",
    repo: "URL-Shortener-Test",
    description: "Create short links with custom aliases or generated codes and track clicks by day.",
    tools: ["Express", "SQLite"],
    areas: {
      "Design Patterns": {
        tools: "Strategy · Dependency injection",
        description: "A custom alias must match the user's request exactly. Generated codes can retry collisions up to five total attempts using an injected code generator.",
        path: "src/modules/url/url.service.js",
      },
      "Backend": {
        tools: "Express · SQLite",
        description: "A single insert claims a short code. Redirects update daily click counts and the most recent visit for each link.",
        path: "src/modules/url/url.repository.js",
      },
    },
  },
  {
    title: "Recipe Book",
    repo: "recipe-book",
    description: "A recipe collection backed by a document database and an Express API.",
    tools: ["React", "Redux", "MongoDB"],
    areas: {
      "Frontend": {
        tools: "React · Redux",
        description: "The React interface uses Redux to manage the recipe collection and connects to a separate Express API.",
      },
      "Backend": {
        tools: "Express · MongoDB",
        description: "A separate Express service exposes the recipe collection to the React client.",
        repo: "recipe-book-backend",
      },
      "Database Design": {
        tools: "MongoDB · Mongoose",
        description: "Each recipe document can embed a list of steps so the instructions travel with the recipe.",
        path: "models/Recipe.js",
        repo: "recipe-book-backend",
      },
    },
  },
];

type Technology = { name: string; icon?: IconType };

export const stack: [string, ...Technology[]][] = [
  ["Frontend",
    { name: "React", icon: SiReact },
    { name: "Angular", icon: SiAngular },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "React Native", icon: SiReact },
    { name: "TypeScript", icon: SiTypescript },
    { name: "JavaScript", icon: SiJavascript },
    { name: "Redux", icon: SiRedux },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "shadcn/ui", icon: SiShadcnui },
    { name: "Anime.js", icon: SiAnimedotjs },
  ],
  ["Backend",
    { name: "Node.js", icon: SiNodedotjs },
    { name: "Express", icon: SiExpress },
    { name: "NestJS", icon: SiNestjs },
    { name: "Microservices", icon: TbTopologyStar3 },
    { name: "REST APIs", icon: TbApi },
  ],
  ["Data & search",
    { name: "MongoDB", icon: SiMongodb },
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "Microsoft SQL Server", icon: DiMsqlServer },
    { name: "Elasticsearch", icon: SiElasticsearch },
    { name: "SQLite", icon: SiSqlite },
    { name: "Mongoose", icon: SiMongoose },
  ],
  ["Event messaging",
    { name: "RabbitMQ", icon: SiRabbitmq },
  ],
  ["Design patterns",
    { name: "Facade", icon: TbLayersIntersect },
    { name: "Repository", icon: TbDatabase },
    { name: "Strategy", icon: TbGitBranch },
    { name: "Command", icon: TbApi },
    { name: "State", icon: TbTopologyStar3 },
    { name: "Dependency injection", icon: TbLayersIntersect },
  ],
  ["DevOps",
    { name: "CI/CD", icon: TbGitBranch },
    { name: "GitHub Actions", icon: SiGithubactions },
    { name: "Docker", icon: SiDocker },
    { name: "AWS", icon: FaAws },
    { name: "On-premises deployments", icon: TbServer },
  ],
];
