export const scenes = [
  {
    label: "Full-stack developer", title: ["Akhil", "Anand"],
    copy: "I’ve spent 6+ years building full-stack applications. On the web, I use React, Angular and Next.js to turn designs into working interfaces.",
  },
  {
    label: "Backend engineering", title: ["Distributed", "systems"],
    copy: "I build APIs and microservices with Node.js, Express and NestJS. I cache frequently requested data to reduce calls to external services.",
  },
  {
    label: "Frontend engineering", title: ["Mobile", "interfaces"],
    copy: "I build mobile apps with React Native and responsive web apps with React. I break complex workflows into steps that fit a phone screen.",
  },
  {
    label: "System design", title: ["Reliable", "workflows"],
    copy: "I design workflows that give users an immediate response while background workers handle time-consuming tasks, retry failures and prevent duplicate updates.",
  },
  {
    label: "Databases", title: ["Data &", "search"],
    copy: "I design schemas and indexes around how applications read and write data. I use Redis to cache frequent lookups and Elasticsearch for full-text search.",
  },
  {
    label: "RabbitMQ", title: ["Event", "messaging"],
    copy: "I use RabbitMQ to pass messages between services. An exchange routes each message to matching queues, where workers pick it up and process it.",
  },
  {
    label: "DevOps & CI/CD", title: ["Build &", "deploy"],
    copy: "I automate builds and tests with Azure DevOps and GitHub Actions. I package services in Docker containers and deploy them to AWS or on-premises servers.",
  },
] as const;

