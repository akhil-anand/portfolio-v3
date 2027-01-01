import { storageDesigns } from "./storage-designs";
import type { IconType } from "react-icons";
import { SiReact, SiAngular, SiNextdotjs, SiTypescript, SiJavascript, SiRedux, SiTailwindcss, SiShadcnui, SiMui, SiAnimedotjs, SiNodedotjs, SiExpress, SiNestjs, SiMongodb, SiPostgresql, SiElasticsearch, SiSqlite, SiMongoose, SiRabbitmq, SiGithubactions, SiDocker, SiBootstrap } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { DiMsqlServer } from "react-icons/di";
import { TbTopologyStar3, TbApi, TbLayersIntersect, TbDatabase, TbGitBranch, TbServer } from "react-icons/tb";

export const github = "https://github.com/akhil-anand";
export const email = "akhilanand.ak01@outlook.com";
export const categories = ["Frontend", "Backend", "Database Design", "DevOps & CI/CD", "System Design", "Design Patterns"] as const;
export type Category = (typeof categories)[number];

export type PipelineStage = "Install" | "Lint" | "Build" | "Test" | "Export" | "Pages" | "Docker" | "Health" | "GHCR" | "Audit";

export type StorageDesign = {
  schema: {
    name: string;
    relation?: "1 → many" | "many → 1" | "0..1 → many";
    fields: [key: "PK" | "FK" | "Unique" | "Embedded" | "Index" | "Data", columns: string][];
  }[];
  description: string;
  redis?: {
    title: string;
    path: string;
    entries: [label: string, value: string][];
    description: string;
  };
};

type Focus = {
  walkthrough?: {
    route: string;
    metrics: string[];
    steps: [action: string, outcome: string, values: string[]][];
  };
  schema?: StorageDesign["schema"];
  redis?: StorageDesign["redis"];
  pipeline?: PipelineStage[];
  flow?: [string, string, string];
  tools?: string;
  patterns?: Record<string, string>;
  description: string;
  path?: string;
  repo?: string;
};

export type Project = {
  title: string;
  repo: string;
  description: string;
  tools: string[];
  demo?: { url: string; image?: string; hint: string };
  // true reuses the main project summary for that category.
  areas: Partial<Record<Category, Focus | true>>;
};

function backendProject(
  title: string, repo: keyof typeof storageDesigns, tools: string[], description: string,
  path: string, walkthrough: NonNullable<Focus["walkthrough"]>,
): Project {
  return {
    title, repo, tools: ["NestJS", "PostgreSQL", ...tools], description,
    areas: {
      Backend: { description, path, walkthrough },
      "Database Design": {
        ...storageDesigns[repo],
        tools: tools.includes("Redis") ? "PostgreSQL · Prisma · Redis" : "PostgreSQL · Prisma",
        path: "prisma/schema.prisma",
      },
    },
  };
}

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
        pipeline: ["Install", "Lint", "Build"],
        path: ".github/workflows/pages.yml",
      },
      "System Design": {
        tools: "TypeScript · Shared logic",
        flow: ["App or demo", "Split rules", "Balances"],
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
        pipeline: ["Install", "Test", "Export", "Pages"],
        path: ".github/workflows/deploy-pages.yml",
      },
      "Design Patterns": {
        description: "Components call one set of project actions to review files, approve milestones and leave feedback. The facade coordinates Redux and browser storage.",
        patterns: { Facade: "features/portal/facade.ts" },
      },
      "System Design": {
        tools: "React · Facade pattern",
        flow: ["UI", "Facade", "Redux & storage"],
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
    title: "Pantry Planner",
    repo: "Pantry-Planner-Test",
    description: "Find groceries nearing expiry and turn missing recipe ingredients into a shopping list.",
    tools: ["Next.js", "TypeScript"],
    areas: { Frontend: true },
    demo: {
      url: "https://akhil-anand.github.io/Pantry-Planner-Test/",
      image: "/projects/pantry-planner.jpg",
      hint: "Open Expiring soon, then check Recipes and add a missing ingredient to your shopping list.",
    },
  },
  {
    title: "Study Room Booker",
    repo: "Study_Room_Booker_Test",
    description: "Filter rooms by time and capacity, then review reservations in My bookings.",
    tools: ["Next.js", "TypeScript"],
    areas: { Frontend: true },
    demo: {
      url: "https://akhil-anand.github.io/Study_Room_Booker_Test/",
      image: "/projects/study-room.jpg",
      hint: "Use the sample account shown on screen to try a reservation. All bookings are simulated.",
    },
  },
  {
    title: "Digital Product Passports",
    repo: "digital-passport-test",
    description: "Explore a product’s origin, materials, care instructions and recycling options.",
    tools: ["Next.js", "TypeScript"],
    areas: { Frontend: true },
    demo: {
      url: "https://akhil-anand.github.io/digital-passport-test/",
      image: "/projects/digital-passport.jpg",
      hint: "Open the dashboard and inspect one of the read-only sample passports.",
    },
  },
  {
    title: "Public Issue Tracker",
    repo: "Public-Issue-Tracker-Test",
    description: "Browse neighborhood reports and follow local repairs from the initial report to resolution.",
    tools: ["Next.js", "React"],
    areas: { Frontend: true },
    demo: {
      url: "https://akhil-anand.github.io/Public-Issue-Tracker-Test/",
      image: "/projects/issue-tracker.jpg",
      hint: "Choose a neighborhood report to see its status and updates.",
    },
  },
  {
    title: "Repair & Warranty Passport",
    repo: "repair-warranty-passport-test",
    description: "Check warranty dates and shared repair history on a public product passport.",
    tools: ["Next.js", "TypeScript"],
    areas: { Frontend: true },
    demo: {
      url: "https://akhil-anand.github.io/repair-warranty-passport-test/",
      image: "/projects/repair-passport.jpg",
      hint: "Explore the sample Barista Express passport and check its warranty details.",
    },
  },
  backendProject("API Rate Limiter", "API-Rate-Limiter", ["Redis", "Lua"],
    "Enforce a shared request quota across API instances with atomic Redis scripts.",
    "src/algorithms.js", {
      route: "GET /resource",
      metrics: ["HTTP status", "Remaining", "Window"],
      steps: [
        ["Request", "This client can make two requests per minute. The first uses one slot.", ["200", "1", "00:00"]],
        ["Switch server", "A second server reads the same Redis counter and uses the last slot.", ["200", "0", "00:10"]],
        ["Try again", "The quota is exhausted. Retry-After tells the client to wait 40 seconds.", ["429", "0", "00:20"]],
        ["Wait 40s", "A new fixed window opens and the next request succeeds.", ["200", "1", "01:00"]],
      ],
    }),
  backendProject("Roomwire Chat", "realtime-chat-application-NodeJS", ["WebSocket"],
    "Stream committed messages to private rooms and replay missed messages after a disconnect.",
    "src/chat.js", {
      route: "POST /rooms/:roomId/messages",
      metrics: ["Messages", "Broadcasts", "Result"],
      steps: [
        ["Send hello", "The server saves “Hello!” and broadcasts it once. The sender loses the HTTP response.", ["1", "1", "Saved"]],
        ["Retry send", "The same client ID and body return the original message without another broadcast.", ["1", "1", "Replay"]],
        ["Change body", "Reusing the client ID with different text causes a conflict. The original stays intact.", ["1", "1", "409"]],
      ],
    }),
  backendProject("Inventory Management", "Inventory-Management-NestJS", ["Prisma"],
    "Track stock transfers between warehouses and keep an audit trail for every movement.",
    "src/service.js", {
      route: "POST /movements",
      metrics: ["North", "South", "Movements"],
      steps: [
        ["Receive 30", "North receives 30 units of BOLT-08.", ["30", "0", "1"]],
        ["Transfer 12", "One transaction debits North and credits South.", ["18", "12", "2"]],
        ["Retry transfer", "The request ID matches the last transfer. The service returns its receipt without moving stock twice.", ["18", "12", "2"]],
      ],
    }),
  backendProject("Notification Service", "Notification-Service-NestJS", ["BullMQ", "Redis"],
    "Queue in-app notifications for background delivery and track retries by job ID.",
    "src/notifications/queue.js", {
      route: "POST /notifications",
      metrics: ["Job state", "Attempts", "Inbox"],
      steps: [
        ["Queue message", "The API returns 202 Accepted with a job ID for “Your order has shipped”.", ["Waiting", "0", "0"]],
        ["Fail delivery", "The database is unavailable. BullMQ schedules a retry in one second.", ["Delayed", "1", "0"]],
        ["Retry delivery", "The worker commits the message to the recipient’s inbox and completes the job.", ["Completed", "2", "1"]],
      ],
    }),
  backendProject("Expense Sharing", "Splitwise-style-Expense-Sharing-NestJS", ["Prisma"],
    "Split group bills down to the last paisa and suggest repayments from net balances.",
    "src/algorithms.js", {
      route: "GET /groups/:groupId/balances",
      metrics: ["Alice", "Bob", "Cara"],
      steps: [
        ["Split ₹100", "Alice pays for lunch. The first member in ID order takes the extra paisa so the shares total exactly ₹100.", ["₹33.34", "₹33.33", "₹33.33"]],
        ["Net balances", "Subtract each share from what that person paid. Bob and Cara each owe Alice ₹33.33.", ["+₹66.66", "−₹33.33", "−₹33.33"]],
        ["Record payment", "Alice records Bob’s repayment. Only Cara’s payment remains.", ["+₹33.33", "₹0", "−₹33.33"]],
      ],
    }),
  backendProject("Website Uptime Monitor", "Website-Uptime-Monitor-NodeJS", ["Node.js"],
    "Schedule HTTP checks and track each outage from the first failure through recovery.",
    "src/repository.js", {
      route: "GET /monitors/:id/summary?hours=24",
      metrics: ["Checks", "Uptime", "Open incidents"],
      steps: [
        ["HTTP 200", "The first scheduled check succeeds.", ["1", "100%", "0"]],
        ["HTTP 503", "The site stops responding successfully. The monitor opens an incident.", ["2", "50%", "1"]],
        ["Timeout", "The next check also fails. Both failures belong to the same outage.", ["3", "33.33%", "1"]],
        ["Recover", "The next successful check closes the incident. Two of four checks succeeded.", ["4", "50%", "0"]],
      ],
    }),
  backendProject("Job Application Tracker", "Job-Application-Tracker-NestJS", ["Prisma"],
    "Track applications, schedule reminders and prevent stale edits from overwriting progress.",
    "src/workflow.js", {
      route: "POST /applications/:id/transitions",
      metrics: ["Stage", "Version", "Result"],
      steps: [
        ["Save job", "Two tabs open the same saved listing at version 1.", ["Saved", "1", "Created"]],
        ["Apply", "The first tab records the application and increments the version.", ["Applied", "2", "Updated"]],
        ["Edit stale tab", "The second tab sends version 1. The API rejects the stale update with a conflict.", ["Applied", "2", "409"]],
        ["Refresh & retry", "With version 2, the second tab can record the interview.", ["Interview", "3", "Updated"]],
      ],
    }),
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
        schema: [
          { name: "Screening", fields: [["PK", "id"]] },
          { name: "Booking", relation: "1 → many", fields: [["PK", "id"], ["FK", "screeningId"], ["Unique", "screeningId, id"]] },
          { name: "Seat", relation: "0..1 → many", fields: [["PK", "screeningId, label"], ["FK", "screeningId"], ["FK", "screeningId, bookingId"]] },
        ],
        description: "Each screening has its own seat inventory. A composite foreign key prevents a seat from being assigned to a booking for another screening.",
        path: "prisma/schema.prisma",
      },
      "DevOps & CI/CD": {
        tools: "GitHub Actions · Docker · GHCR",
        description: "Runs booking tests against PostgreSQL and checks the container’s health before publishing the verified image to GitHub Container Registry.",
        pipeline: ["Lint", "Test", "Audit", "Docker", "GHCR"],
        path: ".github/workflows/ci.yml",
      },
      "Design Patterns": {
        description: "Ticket commands check the booking state before releasing seats. A repeated booking request can return the original reservation, and the inbox prevents duplicate receipts.",
        patterns: {
          "Command · State · Aggregate": "src/modules/ticket.js",
          "Strategy": "src/modules/service.js",
          "Unit of Work · Idempotency · Transactional outbox · Inbox": "src/modules/booking-events.js",
          "Checkout saga": "src/modules/checkout-saga.js",
        },
      },
      "System Design": {
        tools: "NestJS · Repository pattern · Dependency injection",
        flow: ["Controller", "Service", "Repository"],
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
      "Design Patterns": {
        description: "Authentication checks run in sequence. Login and global logout notify audit and event listeners independently.",
        patterns: {
          "Chain of Responsibility": "src/modules/auth/auth.service.js",
          "Observer · Bridge": "src/modules/auth/notifications.js",
        },
      },
      "Backend": {
        tools: "Express · SQLite",
        description: "Rotates refresh tokens within a transaction and lets users revoke one session without signing out on other devices.",
        path: "src/modules/auth/auth.repository.js",
      },
      "Database Design": {
        tools: "SQLite · Foreign keys",
        schema: [
          { name: "users", fields: [["PK", "id"], ["Unique", "email"]] },
          { name: "sessions", relation: "1 → many", fields: [["PK", "id"], ["FK", "userId"]] },
          { name: "refresh_tokens", relation: "1 → many", fields: [["PK", "digest"], ["FK", "sessionId"]] },
        ],
        description: "Users own sessions, and sessions own refresh tokens. Cascading deletes remove dependent records. An expiry index helps find stale sessions.",
        path: "src/config/database.js",
      },
      "DevOps & CI/CD": {
        tools: "GitHub Actions · CI",
        description: "Checks documentation, linting, formatting, test coverage and dependencies when the authentication service changes.",
        pipeline: ["Lint", "Test", "Audit", "Docker", "GHCR"],
        path: ".github/workflows/ci.yml",
      },
      "System Design": {
        tools: "Express · Session management",
        flow: ["Device", "Session", "Refresh tokens"],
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
        description: "NestJS injects a repository that combines search filters and builds a tree of folders and bookmarks.",
        patterns: {
          "Dependency injection": "src/modules/bookmarks/bookmark.service.ts",
          "Repository · Specification · Composite": "src/modules/bookmarks/bookmark.repository.ts",
        },
      },
      "Backend": {
        tools: "NestJS · SQLite",
        description: "The bookmark repository handles persistence and tag lookups behind the service layer.",
        path: "src/modules/bookmarks/bookmark.repository.ts",
      },
      "Database Design": {
        tools: "SQLite · Many-to-many",
        schema: [
          { name: "bookmarks", fields: [["PK", "id"], ["Unique", "url"]] },
          { name: "bookmark_tags", relation: "1 → many", fields: [["PK", "bookmark_id, tag_id"], ["FK", "bookmark_id"], ["FK", "tag_id"]] },
          { name: "tags", relation: "many → 1", fields: [["PK", "id"], ["Unique", "name"]] },
        ],
        description: "A composite primary key prevents duplicate bookmark and tag pairs. A second index speeds up lookups starting with a tag.",
        path: "src/config/database.ts",
      },
      "DevOps & CI/CD": {
        tools: "Docker · GitHub Actions",
        description: "Builds a container image for the bookmark API and publishes it through GitHub Actions.",
        pipeline: ["Docker", "Health", "GHCR"],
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
        description: "Storage adapters support local and remote files. Downloads can add gzip compression, and a queue tracks verification failures for retry.",
        patterns: {
          "Facade · Dependency injection": "src/modules/files/file.service.js",
          "Ports and adapters": "src/modules/files/file.application.js",
          "Local storage adapter": "src/modules/files/file.storage.js",
          "Remote storage adapters": "src/modules/files/remote.js",
          "Decorator · Work queue": "src/modules/files/processing.js",
          "Retry · Dead letter queue": "src/modules/files/file.repository.js",
        },
      },
      "Backend": {
        tools: "Node.js · File storage",
        description: "Streams uploads into private storage, computes SHA-256 digests and keeps file metadata separate from the contents.",
        path: "src/modules/files/file.storage.js",
      },
      "DevOps & CI/CD": {
        tools: "Docker · GitHub Container Registry",
        description: "Builds and tests the upload service image before publishing it to GitHub Container Registry.",
        pipeline: ["Docker", "Health", "GHCR"],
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
        description: "Commands check whether a quiz is open before accepting answers. Each quiz selects a scoring strategy, and a feature flag controls cloning.",
        patterns: {
          "Command · State · Strategy · Prototype · Feature flag": "src/modules/quiz/quiz.service.js",
        },
      },
      "Backend": {
        tools: "NestJS · Transactions",
        description: "The repository runs each submission in a transaction so the score and individual answers are saved together.",
        path: "src/modules/quiz/quiz.repository.js",
      },
      "Database Design": {
        tools: "SQLite · Composite keys",
        schema: [
          { name: "attempts", fields: [["PK", "id"], ["FK", "quizId"]] },
          { name: "answers", relation: "1 → many", fields: [["PK", "attemptId, questionId"], ["FK", "attemptId"], ["FK", "questionId"]] },
          { name: "questions", relation: "many → 1", fields: [["PK", "id"], ["FK", "quizId"]] },
        ],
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
        description: "Generated codes retry collisions while custom aliases must match exactly. A redirect proxy checks access even on cache hits.",
        patterns: {
          "Strategy · Dependency injection · Caching and protection proxy": "src/modules/url/url.service.js",
        },
      },
      "Backend": {
        tools: "Express · SQLite",
        description: "A single insert claims a short code. Redirects update daily click counts and the most recent visit for each link.",
        path: "src/modules/url/url.repository.js",
      },
    },
  },
  {
    title: "Expense Tracker API",
    repo: "Expense-Tracker-API-CRUD-Swagger",
    description: "Record expenses and compare totals across categories and date ranges.",
    tools: ["Express", "SQLite"],
    areas: {
      Backend: { description: "Record expenses and compare totals across categories and date ranges.", path: "src/modules/expense/expense.service.js" },
      "Design Patterns": {
        description: "Commands record expenses while queries build reports from reusable category, date and amount filters.",
        patterns: {
          "CQRS": "src/modules/expense/expense.service.js",
          "Builder · Specification · Repository": "src/modules/expense/expense.repository.js",
        },
      },
    },
  },
  {
    title: "Personal Notes API",
    repo: "Personal-Notes-API-NestJS",
    description: "Restore earlier note versions and recover deleted notes from the trash.",
    tools: ["NestJS", "SQLite"],
    areas: {
      Backend: { description: "Restore earlier note versions and recover deleted notes from the trash.", path: "src/modules/notes/notes.service.ts" },
      "Design Patterns": {
        description: "Edits save snapshots and can reject stale versions. Deleted notes keep their history until the owner purges them.",
        patterns: {
          "Memento · Optimistic locking · Soft delete": "src/modules/notes/notes.repository.ts",
        },
      },
    },
  },
  {
    title: "Weather API Proxy",
    repo: "Weather-API-Proxy-Test",
    description: "Cache forecasts by location and units to reduce calls to weather providers.",
    tools: ["Express", "Node.js"],
    areas: {
      Backend: { description: "Cache forecasts by location and units to reduce calls to weather providers.", path: "src/modules/weather/weather.service.js" },
      "Design Patterns": {
        description: "Concurrent requests share one forecast refresh. The proxy can serve stale data during a refresh and limits calls to failing providers.",
        patterns: {
          "Cache-aside · Request coalescing · Stale-while-revalidate": "src/modules/weather/weather.service.js",
          "Bulkhead · Circuit breaker · Retry with backoff": "src/modules/weather/resilience.js",
        },
      },
    },
  },
  {
    title: "Recipe Book",
    repo: "recipe-book",
    description: "A recipe collection backed by a document database and an Express API.",
    tools: ["React", "Redux", "MongoDB"],
    demo: {
      url: "https://akhil-anand.github.io/recipe-book/",
      image: "/projects/recipe-book.jpg",
      hint: "Explore the Recipe Book homepage and open Collections to see how recipes are organized.",
    },
    areas: {
      "Frontend": true,
      "Backend": {
        tools: "Express · MongoDB",
        description: "A separate Express service exposes the recipe collection to the React client.",
        repo: "recipe-book-backend",
      },
      "Database Design": {
        tools: "MongoDB · Mongoose",
        schema: [{ name: "Recipe", fields: [["Embedded", "steps[]"]] }],
        description: "Each recipe document can embed a list of steps so the instructions travel with the recipe.",
        path: "models/Recipe.js",
        repo: "recipe-book-backend",
      },
    },
  },
];

const colors = {
  blue: "light-dark(#1565c0, #68baff)",
  cyan: "light-dark(#007fa3, #61dafb)",
  red: "light-dark(#cc1644, #ff668c)",
  green: "light-dark(#238442, #61d780)",
  purple: "light-dark(#7041bc, #b897ff)",
  orange: "light-dark(#b84c00, #ff984d)",
  yellow: "light-dark(#937000, #f7df1e)",
  teal: "light-dark(#007f78, #50dad0)",
  ink: "light-dark(#384b82, #b6caff)",
  pg: "light-dark(#336791, #85bce7)",
};

type Technology = { name: string; icon: IconType; color: string; rating: 1 | 2 | 3 | 4 | 5 | null };

export const stack: [string, ...Technology[]][] = [
  ["Frontend",
    { name: "React", icon: SiReact, color: colors.cyan, rating: 5 },
    { name: "Angular", icon: SiAngular, color: colors.red, rating: 5 },
    { name: "Next.js", icon: SiNextdotjs, color: colors.ink, rating: 3 },
    { name: "React Native", icon: SiReact, color: colors.cyan, rating: 3 },
    { name: "TypeScript", icon: SiTypescript, color: colors.blue, rating: 4 },
    { name: "JavaScript", icon: SiJavascript, color: colors.yellow, rating: 5 },
    { name: "Redux", icon: SiRedux, color: colors.purple, rating: 5 },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: colors.cyan, rating: 5 },
    { name: "shadcn/ui", icon: SiShadcnui, color: colors.ink, rating: 5 },
    { name: "Material UI", icon: SiMui, color: colors.blue, rating: 5 },
    { name: "Bootstrap", icon: SiBootstrap, color: colors.purple, rating: 4 },
    // { name: "Anime.js", icon: SiAnimedotjs, color: colors.red, rating: 5 },
  ],
  ["Backend",
    { name: "Node.js", icon: SiNodedotjs, color: colors.green, rating: 4 },
    { name: "Express", icon: SiExpress, color: colors.ink, rating: 5 },
    { name: "NestJS", icon: SiNestjs, color: colors.red, rating: 5 },
    { name: "Microservices", icon: TbTopologyStar3, color: colors.purple, rating: 5 },
    { name: "REST APIs", icon: TbApi, color: colors.teal, rating: 5 },
  ],
  ["Event messaging",
    { name: "RabbitMQ", icon: SiRabbitmq, color: colors.orange, rating: 3 },
  ],
  ["Data & search",
    { name: "MongoDB", icon: SiMongodb, color: colors.green, rating: 4 },
    { name: "PostgreSQL", icon: SiPostgresql, color: colors.pg, rating: 4 },
    { name: "Microsoft SQL Server", icon: DiMsqlServer, color: colors.red, rating: 3 },
    { name: "Elasticsearch", icon: SiElasticsearch, color: colors.teal, rating: 2 },
    { name: "SQLite", icon: SiSqlite, color: colors.blue, rating: 2 },
    { name: "Mongoose", icon: SiMongoose, color: colors.red, rating: 3 },
  ],
  ["Design patterns",
    { name: "Facade", icon: TbLayersIntersect, color: colors.purple, rating: null },
    { name: "Repository", icon: TbDatabase, color: colors.blue, rating: null },
    { name: "Strategy", icon: TbGitBranch, color: colors.green, rating: null },
    { name: "Command", icon: TbApi, color: colors.orange, rating: null },
    { name: "State", icon: TbTopologyStar3, color: colors.cyan, rating: null },
    { name: "Dependency injection", icon: TbLayersIntersect, color: colors.red, rating: null },
  ],
  ["DevOps",
    { name: "CI/CD", icon: TbGitBranch, color: colors.orange, rating: 4 },
    { name: "GitHub Actions", icon: SiGithubactions, color: colors.blue, rating: 3 },
    { name: "Docker", icon: SiDocker, color: colors.blue, rating: 3 },
    { name: "AWS", icon: FaAws, color: colors.orange, rating: 2 },
    { name: "On-premises deployments", icon: TbServer, color: colors.teal, rating: 3 },
  ],
];
