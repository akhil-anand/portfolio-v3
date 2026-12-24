export const scenes = [
  {
    label: "Full-stack developer", title: ["Akhil", "Anand"],
    copy: "I’ve spent 6+ years building full-stack applications. On the web, I use React, Angular and Next.js to turn designs into working interfaces.",
  },
  {
    label: "Backend engineering", title: ["Distributed", "systems"],
    copy: "I build APIs and microservices with Node.js, Express and NestJS. My weather proxy caches forecasts so repeat requests can skip a call to the weather service.",
  },
  {
    label: "Frontend engineering", title: ["Mobile", "interfaces"],
    copy: "I build mobile apps with React Native and responsive web apps with React. In SplitTrip, friends can check expenses and settle up from a phone.",
  },
  {
    label: "System design", title: ["Design", "patterns"],
    copy: "In Studio Desk, a Facade gives React components one place to call project actions. I use the Repository pattern to keep queries out of business logic.",
  },
  {
    label: "Databases", title: ["Data &", "search"],
    copy: "I model documents in MongoDB and relational data in PostgreSQL and Microsoft SQL Server. For full-text search, I use Elasticsearch.",
  },
  {
    label: "RabbitMQ", title: ["Event", "messaging"],
    copy: "I use RabbitMQ to pass messages between services. An exchange routes each message to matching queues, where workers pick it up and process it.",
  },
  {
    label: "DevOps & CI/CD", title: ["Build &", "deploy"],
    copy: "I automate builds and tests with GitHub Actions, package services in Docker containers and deploy them to AWS or on-premises servers.",
  },
] as const;

