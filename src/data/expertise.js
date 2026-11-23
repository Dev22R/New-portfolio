export const expertiseCards = [
  {
    id: "rest-api",
    title: "REST API Architecture",
    category: "Backend Architecture",
    iconName: "Server",
    explanation:
      "Designing clean, stateless, and resource-oriented RESTful APIs following standard HTTP methods, strict semantic status codes, uniform response envelopes, and comprehensive error handling pipelines.",
    keyPoints: [
      "Resource naming & nested routing best practices",
      "Standardized JSON response envelope { success, data, error }",
      "Rate limiting, pagination, and query filtering",
      "Automated payload schema validation with Joi / Zod"
    ]
  },
  {
    id: "auth",
    title: "Authentication & Authorization",
    category: "Security & Access",
    iconName: "ShieldCheck",
    explanation:
      "Implementing bulletproof security perimeters using JSON Web Tokens (JWT) with HTTP-only cookies, automated refresh token rotation, password hashing with bcrypt, and granular Role-Based Access Control (RBAC).",
    keyPoints: [
      "Stateless access token + refresh token rotation",
      "HttpOnly, SameSite, Secure cookie strategies",
      "Role-Based Access Control (RBAC) middleware",
      "Brute-force protection & account lockouts"
    ]
  },
  {
    id: "database",
    title: "Database Design & Optimization",
    category: "Data Engineering",
    iconName: "Database",
    explanation:
      "Modeling relational and non-relational document structures in MongoDB. Crafting optimized compound indexes, executing aggregation pipelines, managing data lifecycles, and integrating Redis in-memory caches.",
    keyPoints: [
      "Document schema design & reference modeling",
      "Compound indexing & query plan analysis",
      "Multi-stage MongoDB aggregation pipelines",
      "Redis caching layer for high-throughput reads"
    ]
  },
  {
    id: "realtime",
    title: "Real-Time Applications",
    category: "Streaming & Events",
    iconName: "Zap",
    explanation:
      "Building low-latency bidirectional communication architectures using Socket.IO and WebSockets for chat, live notifications, real-time presence indicators, and collaborative application states.",
    keyPoints: [
      "Socket room isolation and custom namespaces",
      "Connection recovery & heartbeat reconciliation",
      "Event-driven architecture with clean emitters",
      "Broadcasting with payload minimization"
    ]
  },
  {
    id: "payments",
    title: "Payment Gateway Integration",
    category: "Financial Integrations",
    iconName: "CreditCard",
    explanation:
      "Integrating production payment gateways such as Razorpay with strict order creation flows, client checkout modules, payment verification, and automated transaction dispute handling.",
    keyPoints: [
      "Server-side order creation & price validation",
      "Frontend Razorpay SDK modal integration",
      "HMAC SHA-256 cryptographic signature validation",
      "Audit logging and transactional state integrity"
    ]
  },
  {
    id: "webhooks",
    title: "Webhook Handling",
    category: "Event Processing",
    iconName: "Webhook",
    explanation:
      "Constructing resilient, idempotent webhook ingest endpoints capable of processing asynchronous external event streams with payload signature validation and retry resilience.",
    keyPoints: [
      "Cryptographic signature verification",
      "Idempotency keys to prevent duplicate actions",
      "Immediate 200 OK acknowledgment with async processing",
      "Dead-letter queues and failure retry logging"
    ]
  },
  {
    id: "file-upload",
    title: "File Upload Systems",
    category: "Media Handling",
    iconName: "UploadCloud",
    explanation:
      "Engineering safe, efficient file ingestion pipelines handling multipart form-data, MIME-type verification, payload size limits, and cloud object storage integration with secure streaming.",
    keyPoints: [
      "Multer streaming memory / disk storage",
      "Magic number & MIME-type binary validation",
      "Cloud storage integration (Cloudinary / S3 / Firebase)",
      "Image resizing and webp format optimization"
    ]
  },
  {
    id: "integrations",
    title: "Third-Party Integrations",
    category: "API Ecosystems",
    iconName: "Cpu",
    explanation:
      "Connecting web applications with external SaaS ecosystems, OAuth providers, notification gateways (Firebase Cloud Messaging), and SMS/Email dispatchers with defensive error wrapping.",
    keyPoints: [
      "Resilient Axios HTTP clients with retry interceptors",
      "Firebase Cloud Messaging (FCM) device push",
      "OAuth 2.0 social login workflows",
      "Secure API key management via environment vaults"
    ]
  },
  {
    id: "performance",
    title: "Application Performance",
    category: "Engineering Quality",
    iconName: "Activity",
    explanation:
      "Auditing and enhancing frontend and backend speed through React memoization, code-splitting, lazy imports, lean bundle sizes, server-side payload compression, and asset optimization.",
    keyPoints: [
      "React.lazy, Suspense, and route-based code-splitting",
      "Memoization with useMemo, useCallback & memo",
      "Gzip / Brotli compression and HTTP cache headers",
      "Core Web Vitals tuning for high performance"
    ]
  },
  {
    id: "devops",
    title: "Deployment & CI/CD",
    category: "Infrastructure",
    iconName: "CloudCog",
    explanation:
      "Deploying scalable web applications across VPS environments, configuring Nginx reverse proxies with SSL/TLS certificates, running continuous integration via GitHub Actions, and PM2 process management.",
    keyPoints: [
      "Nginx reverse proxy, gzip, and SSL via Let's Encrypt",
      "PM2 process cluster management and zero-downtime reloads",
      "GitHub Actions automated lint, test, and build pipelines",
      "12-Factor App environment configuration"
    ]
  }
];
