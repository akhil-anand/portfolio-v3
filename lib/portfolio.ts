import type { IconType } from "react-icons";
import { SiReact, SiAngular, SiNextdotjs, SiTypescript, SiJavascript, SiRedux, SiTailwindcss, SiShadcnui, SiAnimedotjs, SiNodedotjs, SiExpress, SiNestjs, SiMongodb, SiPostgresql, SiElasticsearch, SiSqlite, SiMongoose, SiRabbitmq, SiGithubactions, SiDocker } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { DiMsqlServer } from "react-icons/di";
import { TbTopologyStar3, TbApi, TbLayersIntersect, TbDatabase, TbGitBranch, TbServer } from "react-icons/tb";

export const github = "https://github.com/akhil-anand";
export const email = "akhilanand.ak01@gmail.com";
export const projects = [
  {
    title: "SplitTrip",
    repo: "SplitTrip-test",
    description: "Split group expenses and see who owes whom. Calculating each share in cents keeps the final balance exact.",
    tools: ["Next.js", "TypeScript"],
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
    demo: {
      url: "https://akhil-anand.github.io/Freelancer-Client-Portal-Test/",
      image: "/projects/studio-desk.jpg",
      hint: "Open the Forma project and compare the milestone timeline with its deliverables.",
    },
  },
  {
    title: "Authentication Service",
    repo: "Authentication-Service-ExpressJS",
    description: "Sign out on one device while keeping your other sessions active.",
    tools: ["Express", "Docker"],
  },
  {
    title: "Bookmark Manager",
    repo: "Bookmark-Manager-NestJS",
    description: "Organize bookmarks with searchable tags. A database constraint prevents duplicate tags on each link.",
    tools: ["NestJS", "SQLite"],
  },
  {
    title: "File Upload Service",
    repo: "File-Upload-NodeJs",
    description: "Streams uploads to private storage so memory use stays bounded as files grow.",
    tools: ["Node.js"],
  },
  {
    title: "Recipe Book",
    repo: "recipe-book",
    description: "A recipe collection backed by a document database and an Express API.",
    tools: ["React", "Redux", "MongoDB"],
  },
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


