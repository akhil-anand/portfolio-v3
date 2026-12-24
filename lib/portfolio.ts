import type { IconType } from "react-icons";
import { SiReact, SiAngular, SiNextdotjs, SiTypescript, SiJavascript, SiRedux, SiTailwindcss, SiShadcnui, SiAnimedotjs, SiNodedotjs, SiExpress, SiNestjs, SiMongodb, SiPostgresql, SiElasticsearch, SiSqlite, SiMongoose, SiRabbitmq, SiGithubactions, SiDocker } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { DiMsqlServer } from "react-icons/di";
import { TbTopologyStar3, TbApi, TbLayersIntersect, TbDatabase, TbGitBranch, TbServer } from "react-icons/tb";

export const github = "https://github.com/akhil-anand";
export const email = "akhilanand.ak01@gmail.com";
export const projects = [
  ["SplitTrip", "SplitTrip-test", "A shared travel ledger that splits expenses down to the last cent.", "Next.js · TypeScript", true],
  ["Studio Desk", "Freelancer-Client-Portal-Test", "A client portal for reviewing milestones, deliverables and feedback in one place.", "React · Redux Toolkit", true],
  ["Authentication Service", "Authentication-Service-ExpressJS", "Sign out on one device while keeping your other sessions active.", "Express · Docker", false],
  ["Bookmark Manager", "Bookmark-Manager-NestJS", "Organize bookmarks with searchable tags. A database constraint prevents duplicate tags on each link.", "NestJS · SQLite", false],
  ["File Upload Service", "File-Upload-NodeJs", "Streams uploads to private storage so memory use stays bounded as files grow.", "Node.js", false],
  ["Recipe Book", "recipe-book", "A recipe collection backed by a document database and an Express API.", "React · Redux · MongoDB", false],
] as const;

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
  ],
  ["DevOps",
    { name: "CI/CD", icon: TbGitBranch },
    { name: "GitHub Actions", icon: SiGithubactions },
    { name: "Docker", icon: SiDocker },
    { name: "AWS", icon: FaAws },
    { name: "On-premises deployments", icon: TbServer },
  ],
];

