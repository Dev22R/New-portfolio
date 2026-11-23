export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Modern, performant, and accessible client-side interfaces with reactive state and fluid animations.",
    skills: [
      { name: "React.js", level: "Advanced", focus: "Component architecture, Custom Hooks, Performance optimization" },
      { name: "JavaScript (ES6+)", level: "Advanced", focus: "Async/Await, Closures, Event Loop, DOM Manipulation" },
      { name: "Tailwind CSS", level: "Advanced", focus: "Responsive design, Design systems, Modern utility styling" },
      { name: "Redux Toolkit", level: "Proficient", focus: "Global state, RTK Query, Slice architecture" },
      { name: "React Router", level: "Advanced", focus: "Dynamic routing, Protected routes, Layout wrappers" },
      { name: "Framer Motion", level: "Proficient", focus: "Spring physics, Layout animations, Page transitions" },
      { name: "HTML5 & CSS3", level: "Advanced", focus: "Semantic markup, Flexbox, Grid, CSS Variables" },
      { name: "Responsive Web Design", level: "Advanced", focus: "Mobile-first workflows, Cross-browser compatibility" }
    ]
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Robust server-side architecture, secure API gateways, and scalable business logic.",
    skills: [
      { name: "Node.js", level: "Advanced", focus: "Event-driven runtime, Streams, Concurrency handling" },
      { name: "Express.js", level: "Advanced", focus: "RESTful endpoints, Custom middleware, Error pipelines" },
      { name: "REST API Development", level: "Advanced", focus: "Resource modeling, Rate limiting, Clean status codes" },
      { name: "JWT Authentication", level: "Advanced", focus: "Stateless tokens, Refresh rotation, Cookie security" },
      { name: "Role-Based Access Control", level: "Proficient", focus: "Granular permissions, Route guards, Hierarchy" },
      { name: "Middleware Architecture", level: "Advanced", focus: "Logging, Request validation, CORS, Exception handlers" },
      { name: "NestJS", level: "Proficient", focus: "Modular architecture, Dependency injection, TypeScript" },
      { name: "Fastify", level: "Proficient", focus: "High-throughput services, Schema compilation" },
      { name: "Webhooks", level: "Proficient", focus: "Signature verification, Idempotent processing" }
    ]
  },
  {
    id: "database",
    title: "Database & Storage",
    description: "Structured data models, efficient document stores, and in-memory caching systems.",
    skills: [
      { name: "MongoDB", level: "Advanced", focus: "Aggregation pipeline, Schema indexing, Replication" },
      { name: "Mongoose", level: "Advanced", focus: "Schema validation, Middleware hooks, Population" },
      { name: "Redis", level: "Proficient", focus: "In-memory caching, Key-value expiration, Session stores" },
      { name: "Database Schema Design", level: "Advanced", focus: "Normalization vs Denormalization, Document relations" },
      { name: "Data Modeling", level: "Advanced", focus: "Entity lifecycle, Access patterns, Validation rules" },
      { name: "Query Optimization", level: "Proficient", focus: "Compound indexing, Explain plans, Projection filters" }
    ]
  },
  {
    id: "realtime",
    title: "Real-Time & Integrations",
    description: "Bi-directional communication channels, cloud notifications, and third-party payment rails.",
    skills: [
      { name: "Socket.IO", level: "Proficient", focus: "Rooms, Namespaces, Event dispatching, Fallback polling" },
      { name: "WebSockets", level: "Proficient", focus: "Low-latency state sync, Heartbeat connections" },
      { name: "Firebase Cloud Messaging", level: "Proficient", focus: "Device tokens, Push notifications, Background sync" },
      { name: "Razorpay Integration", level: "Proficient", focus: "Order creation, Checkout workflows, Webhook verification" },
      { name: "Third-Party API Integration", level: "Advanced", focus: "REST/SDK consumers, Axios interceptors, Retry logic" },
      { name: "Push Notifications", level: "Proficient", focus: "Web Push API, Service Workers, User engagement" }
    ]
  },
  {
    id: "tools",
    title: "Development Tools",
    description: "Professional developer toolchain for version control, testing, API documentation, and debugging.",
    skills: [
      { name: "Git", level: "Advanced", focus: "Branching strategies, Rebase, Interactive staging" },
      { name: "GitHub", level: "Advanced", focus: "Code reviews, PR templates, Issue tracking" },
      { name: "VS Code", level: "Advanced", focus: "Workspace settings, Debugger profiles, Extensions" },
      { name: "Postman", level: "Advanced", focus: "Environment variables, Collection runners, Automated tests" },
      { name: "Swagger / OpenAPI", level: "Proficient", focus: "Interactive documentation, API contracts" },
      { name: "npm / pnpm", level: "Advanced", focus: "Package management, Scripts, Semantic versioning" },
      { name: "Docker", level: "Proficient", focus: "Containerization, Multi-stage builds, Compose setups" }
    ]
  },
  {
    id: "devops",
    title: "Deployment & DevOps",
    description: "Practical production deployment, server configuration, and continuous integration workflows.",
    skills: [
      { name: "CI/CD Fundamentals", level: "Proficient", focus: "Automated linting, Test suites, Build checks" },
      { name: "GitHub Actions", level: "Proficient", focus: "Workflow automation, Deployment triggers, Secrets" },
      { name: "VPS Deployment", level: "Proficient", focus: "Ubuntu servers, Process management with PM2, Firewalls" },
      { name: "Nginx", level: "Proficient", focus: "Reverse proxying, SSL termination, Gzip compression" },
      { name: "Linux Basics", level: "Proficient", focus: "CLI navigation, Permissions, Systemd services" },
      { name: "Environment Configuration", level: "Advanced", focus: "12-factor principles, Multi-stage env variables" }
    ]
  }
];
