export const projectsData = [
  {
    id: "gharzo-reality",
    slug: "gharzo-reality",
    title: "Gharzo Reality",
    tagline: "Commercial Real Estate Platform & Multi-Panel Property Management Ecosystem",
    category: "Real Estate & Property Technology",
    platformType: "Multi-Panel Enterprise Ecosystem (Main Website + Admin Panel + Subadmin Panel)",
    badge: "Commercial Real Estate Platform",
    architectureBadge: "MULTI-PANEL RBAC ECOSYSTEM",
    shortDescription:
      "A production real estate management solution with dedicated public, administrative, and role-gated subadmin portals for property discovery and operations.",
    overview:
      "Gharzo Reality is a commercial real estate platform engineered to bridge property seekers, listing brokers, regional supervisors, and platform administrators. Built on a modular full-stack MERN architecture, the platform separates concerns into three dedicated portals: a fast public discovery website, an authoritative master administration console, and a permission-controlled subadmin management panel. This multi-panel architecture ensures that administrative controls and sensitive broker records remain strictly isolated from consumer-facing search traffic.",
    role: "Full Stack Web Developer",
    duration: "Production Engineering Cycle",
    client: "Gharzo Real Estate Platform",
    systemMetrics: [
      { label: "CONNECTED PANELS", value: "3 Dedicated Portals" },
      { label: "AUTH ARCHITECTURE", value: "JWT + RBAC Matrix" },
      { label: "SEARCH BUDGET", value: "<50ms Indexed Query" },
      { label: "SCHEMA MODEL", value: "Mongoose Normalized" }
    ],
    architectureHighlights: [
      "Three isolated frontend portals connecting to a centralized Express REST API gateway",
      "Granular role-based access control (RBAC) securing broker and listing management",
      "Compound indexed MongoDB collections enabling rapid multi-criteria property searches",
      "Lead triage pipeline routing buyer inquiries directly to verified listing agents"
    ],
    contributions: [
      "Engineered the public-facing React portal with compound search drawers, multi-criteria filtering, and responsive property showcases.",
      "Developed the master Admin Panel (admin.gharzoreality.com) for centralized inventory verification, broker onboarding, and platform auditing.",
      "Designed and implemented the permission-based Subadmin Panel with granular role guards, territory scopes, and restricted moderation rights.",
      "Structured normalized MongoDB schemas with compound indexing for pricing tiers, locality ranges, and listing categorization.",
      "Implemented secure JWT authentication and role-based access control (RBAC) middleware protecting administrative REST endpoints."
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT & RBAC",
      "Tailwind CSS",
      "REST APIs"
    ],
    features: [
      "Public property discovery with price, locality, sq.ft, and amenity filters",
      "Master administrative dashboard for listing approvals and broker moderation",
      "Permission-based subadmin access for assigned regional operations",
      "Direct lead capture pipelines connecting property buyers to verified brokers",
      "Secure role-based route guards and token-authenticated API requests",
      "Responsive image galleries and structured property specification matrices"
    ],
    challenges: [
      {
        title: "Granular Permission Isolation Across Admin & Subadmin Tiers",
        description:
          "Designing a strict authorization layer where subadmins could review and curate localized listings without granting them access to system-wide configurations or broker billing data.",
        solution:
          "Engineered declarative RBAC middleware in Express that evaluates granular permission bits on incoming JWT claims, returning 403 Forbidden on out-of-scope route access."
      },
      {
        title: "Multi-Criteria Property Query Performance",
        description:
          "Handling multi-faceted property queries (combining price ranges, property types, and geospatial locality keywords) without latency spikes.",
        solution:
          "Created compound indexes on MongoDB collections ({ locality: 1, category: 1, price: 1 }) and built an expressive query parser with projection filters that keeps server response times sub-50ms."
      }
    ],
    panels: [
      {
        id: "main-website",
        name: "Main Public Website",
        role: "Public Real Estate Platform",
        url: "https://gharzoreality.com",
        status: "Live in Production",
        isVerified: true,
        badge: "PUBLIC FACING",
        description:
          "The primary consumer portal where property buyers and tenants explore verified residential, commercial, and land listings with instant lead inquiry submission.",
        capabilities: [
          "Fast multi-faceted property search & compound filtering",
          "Interactive property cards and specification galleries",
          "Lead capture form routing directly to broker inboxes",
          "Fully responsive design optimized for mobile & desktop"
        ]
      },
      {
        id: "admin-panel",
        name: "Master Admin Panel",
        role: "Central Platform Governance",
        url: "https://admin.gharzoreality.com",
        status: "Live in Production",
        isVerified: true,
        badge: "SUPERADMIN CONTROL",
        description:
          "The central administrative dashboard empowering platform executives to verify listings, monitor platform activity, onboard verified brokers, and manage global settings.",
        capabilities: [
          "Comprehensive listing moderation & approval pipeline",
          "Broker & agency credential verification workflow",
          "System-wide analytics, traffic logs, and activity telemetry",
          "Global platform configurations and territory management"
        ]
      },
      {
        id: "subadmin-panel",
        name: "Subadmin Management Panel",
        role: "Role & Permission-Based Staff Portal",
        url: "https://subadmin.gharzoreality.com",
        status: "Role-Based Staff Access (URL Verification In Progress)",
        isVerified: false,
        badge: "PERMISSION CONTROLLED",
        description:
          "A secure, role-restricted management interface for regional coordinators and operations teams to review listings and handle localized customer inquiries without full system privileges.",
        capabilities: [
          "Granular permission matrix (View / Review / Edit / Assign)",
          "Assigned territory filtering and scoped listing access",
          "Lead triage and broker follow-up tracking",
          "Restricted view preventing access to master platform configuration"
        ]
      }
    ],
    architecture: {
      overview:
        "Multi-tier architecture linking three frontend portals to an Express REST API backend and a normalized MongoDB database with role-based access control.",
      layers: [
        {
          layer: "Presentation Tier",
          details:
            "Three distinct React frontends (Public portal, Superadmin dashboard, Subadmin operational interface) built with responsive Tailwind CSS."
        },
        {
          layer: "API Gateway & Security",
          details:
            "Node.js & Express API with JWT verification, CORS policy enforcement, and permission-bit evaluation middleware."
        },
        {
          layer: "Database Tier",
          details:
            "MongoDB Atlas cluster with compound indexes for property attributes, user credentials, and role matrices."
        }
      ],
      workflow:
        "Public User / Admin / Subadmin ──▶ JWT Authentication Gateway ──▶ RBAC Permission Check ──▶ Express REST Services ──▶ MongoDB Atlas"
    },
    systemPipeline: [
      { step: "01", name: "Public Interface", tech: "gharzoreality.com" },
      { step: "02", name: "Admin Dashboard", tech: "admin.gharzoreality.com" },
      { step: "03", name: "Subadmin Portal", tech: "Permission-Based Console" },
      { step: "04", name: "Unified Backend", tech: "Express REST + MongoDB" }
    ],
    liveUrl: "https://gharzoreality.com",
    githubUrl: "https://github.com/Dev22R"
  },
  {
    id: "agriebook-hub",
    slug: "agriebook-hub",
    title: "AgriEbook Hub",
    tagline: "Agriculture Digital Learning & Real-Time Expert Consultation Ecosystem",
    category: "Digital Agronomy & Education Technology",
    platformType: "4-Panel Integrated Ecosystem (Main Web + Sales + Admin + Subadmin)",
    badge: "Featured Production System",
    architectureBadge: "4-PANEL EVENT-DRIVEN PLATFORM",
    shortDescription:
      "A comprehensive digital agriculture platform connecting farming communities with ebooks, media content, sales operations, and live agronomist consultations.",
    overview:
      "AgriEbook Hub is an end-to-end digital learning and agronomy consultation platform designed to democratize verified agricultural research and expert guidance for farmers. Operating as an interconnected 4-panel ecosystem, the platform coordinates educational media distribution on the public website, subscription and commercial pipelines in the Sales Panel, central content and credential management in the Admin Panel, and community moderation in the Subadmin Panel. All four applications share a unified Express API and real-time Socket.IO communication cluster.",
    role: "Lead Full Stack Engineer",
    duration: "Multi-month Engineering Cycle",
    client: "Agricultural Education Initiative",
    systemMetrics: [
      { label: "CONNECTED PANELS", value: "4 Dedicated Portals" },
      { label: "REAL-TIME PROTOCOL", value: "Socket.IO WebSockets" },
      { label: "LATENCY TARGET", value: "<100ms Bi-directional" },
      { label: "MEDIA STREAMING", value: "PDFs, Audio & Video" }
    ],
    architectureHighlights: [
      "Four synchronized panels: Public Website, Sales Operations, Master Admin, and Subadmin",
      "Bi-directional Socket.IO expert consultation gateway with automated room management",
      "Tiered role-based access control (RBAC) across Farmers, Specialists, Sales Reps, and Admins",
      "Multilingual media caching layer delivering seamless streaming over rural network bandwidth"
    ],
    contributions: [
      "Architected the full-stack system serving four independent web applications from a centralized Node.js/Express backend.",
      "Designed and implemented the bi-directional Socket.IO real-time consultation module for direct farmer-to-expert messaging.",
      "Built the Sales Panel (sales.agriebookhub.com) with subscription tracking, lead pipelines, and revenue monitoring.",
      "Engineered the Master Admin (admin.agriebookhub.com) and Subadmin (subadmin.agriebookhub.com) portals for content curation, expert onboarding, and ticket triage.",
      "Optimized media asset streaming and document caching to ensure seamless delivery over constrained rural network bandwidth."
    ],
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Firebase"
    ],
    features: [
      "Four synchronized panels: Public Website, Sales Operations, Master Admin, and Subadmin",
      "Digital ebook catalogue and streaming educational video/audio modules",
      "Real-time farmer-agronomist consultation rooms via Socket.IO",
      "Tiered subscription management and commercial sales analytics",
      "AI Crop Doctor module integration for automated symptom diagnosis guidance",
      "Cloud messaging notifications dispatching real-time updates to farmers"
    ],
    challenges: [
      {
        title: "Synchronizing State & Authorization Across Four Dedicated Portals",
        description:
          "Maintaining coherent session tokens, user roles, and access boundaries across four distinct subdomains without cross-origin authentication collisions.",
        solution:
          "Configured unified cookie and authorization bearer standards with centralized JWT decoding, token refresh pipelines, and domain-scoped CORS rules."
      },
      {
        title: "High-Performance Media Delivery for Rural Connectivity",
        description:
          "Farmers frequently access educational resources and consultation streams over 2G/3G rural networks with frequent disconnections.",
        solution:
          "Implemented client-side Redux Toolkit caching, responsive asset compression, and Socket.IO heartbeat reconnect logic that recovers interrupted chat states gracefully."
      }
    ],
    panels: [
      {
        id: "main-website",
        name: "Main Public Learning Portal",
        role: "Consumer & Learner Web App",
        url: "https://agriebookhub.com",
        status: "Live in Production",
        isVerified: true,
        badge: "PUBLIC PORTAL",
        description:
          "The primary learning destination where farmers and students access verified agronomy ebooks, educational videos, audio lectures, and request expert consultations.",
        capabilities: [
          "Multilingual digital ebook library with embedded reader",
          "Video and audio educational streaming catalog",
          "AI Crop Doctor diagnostic intake module",
          "Socket.IO real-time expert chat consultation channel"
        ]
      },
      {
        id: "sales-panel",
        name: "Sales Operations Panel",
        role: "Commercial & Subscription Management",
        url: "https://sales.agriebookhub.com",
        status: "Live in Production",
        isVerified: true,
        badge: "COMMERCIAL HUB",
        description:
          "The operational sales portal where sales executives manage institutional licenses, track farmer subscription plans, monitor conversion rates, and generate commercial reports.",
        capabilities: [
          "Tiered subscription package creation & lifecycle management",
          "Institutional and group agriculture licensing workflow",
          "Lead conversion pipeline and sales team activity tracking",
          "Automated invoicing and payment reconciliation ledgers"
        ]
      },
      {
        id: "admin-panel",
        name: "Master Admin Console",
        role: "Central Content & Platform Control",
        url: "https://admin.agriebookhub.com",
        status: "Live in Production",
        isVerified: true,
        badge: "CENTRAL GOVERNANCE",
        description:
          "The master control center for publishing agricultural ebooks, approving expert agronomist credentials, configuring platform taxonomy, and monitoring system uptime.",
        capabilities: [
          "Ebook, audio, and video content publishing pipeline",
          "Agronomist expert onboarding and credential verification",
          "System-wide user directory and subscription overrides",
          "Platform-wide telemetry and Socket.IO connection metrics"
        ]
      },
      {
        id: "subadmin-panel",
        name: "Subadmin Operations Panel",
        role: "Community Support & Content Moderation",
        url: "https://subadmin.agriebookhub.com",
        status: "Live in Production",
        isVerified: true,
        badge: "SUPPORT & TRIAGE",
        description:
          "A focused operational panel for customer care teams and regional community managers to review content comments, handle support tickets, and resolve farmer inquiries.",
        capabilities: [
          "Farmer query and ticket triage management",
          "Community forum and review moderation queue",
          "Assigned regional expert schedule tracking",
          "Support ticket resolution audit trails"
        ]
      }
    ],
    architecture: {
      overview:
        "A distributed 4-panel frontend ecosystem communicating with a clustered Express API gateway, utilizing MongoDB for persistent storage, and Socket.IO for low-latency live consultations.",
      layers: [
        {
          layer: "Multi-Panel Client Tier",
          details:
            "Four dedicated React applications (Public Hub, Sales Dashboard, Master Admin, Subadmin Portal) with synchronized design tokens."
        },
        {
          layer: "Central API Gateway",
          details:
            "Node.js & Express REST gateway managing rate limiting, session verification, and content distribution."
        },
        {
          layer: "Real-Time Consultation Tier",
          details:
            "Socket.IO WebSocket rooms facilitating live messaging between farmers and agronomy specialists."
        },
        {
          layer: "Persistence & Notification Tier",
          details:
            "MongoDB Atlas cluster with compound taxonomy indexing paired with Firebase Cloud Messaging for push alerts."
        }
      ],
      workflow:
        "Farmers & Staff (4 Panels) ──▶ Express API Gateway ──▶ Socket.IO Real-Time Engine ──▶ MongoDB Atlas + FCM"
    },
    systemPipeline: [
      { step: "01", name: "Public Hub", tech: "agriebookhub.com" },
      { step: "02", name: "Sales Console", tech: "sales.agriebookhub.com" },
      { step: "03", name: "Admin Portal", tech: "admin.agriebookhub.com" },
      { step: "04", name: "Subadmin Triage", tech: "subadmin.agriebookhub.com" }
    ],
    liveUrl: "https://agriebookhub.com",
    githubUrl: "https://github.com/Dev22R"
  },
  {
    id: "campuscloud360",
    slug: "campuscloud360",
    title: "CampusCloud360",
    tagline: "Enterprise Multi-Department Education Management Platform",
    category: "Education Technology & Institutional Management",
    platformType: "3-Department Institutional Platform (Account + Sports + Library Panels)",
    badge: "Enterprise Institutional System",
    architectureBadge: "3-DEPARTMENT PORTAL SYSTEM",
    shortDescription:
      "An integrated institutional education platform coordinating specialized administrative workflows across Account, Sports, and Library departments.",
    overview:
      "CampusCloud360 is an enterprise-grade education management platform designed to streamline complex departmental operations in academic institutions. Rather than forcing diverse administrative tasks into a single cluttered interface, CampusCloud360 decouples functionality into three specialized, department-specific panels: the Account Department Panel for student billing and financial auditing, the Sports Department Panel for athletic rosters and facility scheduling, and the Library Department Panel for cataloging and circulation control. All three panels reference centralized student and faculty identities while enforcing strict departmental boundary isolation.",
    role: "Full Stack Web Developer",
    duration: "Full Stack Implementation",
    client: "CampusCloud360 Institutional Platform",
    systemMetrics: [
      { label: "CONNECTED PANELS", value: "3 Department Portals" },
      { label: "DATA BOUNDARIES", value: "Strict Department Scopes" },
      { label: "CORE ENTITY", value: "Unified Student Directory" },
      { label: "CIRCULATION ENGINE", value: "Transactional Mongoose" }
    ],
    architectureHighlights: [
      "Three isolated departmental panels: Account Department, Sports Department, and Library Department",
      "Departmental data isolation ensuring accounts officers cannot alter sports or library records",
      "Centralized identity mapping connecting student and faculty IDs across all three administrative departments",
      "Automated financial receipts and library circulation fine calculation pipelines"
    ],
    contributions: [
      "Engineered the multi-department frontend architecture unifying the Account, Sports, and Library administration interfaces under a cohesive design system.",
      "Developed the financial ledger and fee installment workflows in the Account Panel with automated receipt generation.",
      "Built the athletic roster management, tournament scheduler, and sports equipment inventory tracking in the Sports Panel.",
      "Implemented the book accession catalog, circulation check-in/check-out engine, and automated fine calculation routines in the Library Panel.",
      "Designed normalized relational MongoDB schemas linking department-specific records to centralized student and faculty identities."
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT & Department Scopes",
      "Tailwind CSS",
      "REST APIs"
    ],
    features: [
      "Three dedicated departmental panels: Account, Sports, and Library Management",
      "Account Panel: Fee structure configuration, installment ledgers, and billing receipts",
      "Sports Panel: Team rosters, facility booking schedules, and equipment checkouts",
      "Library Panel: Accession cataloging, barcode circulation, and overdue fine calculations",
      "Departmental data isolation ensuring strict access boundaries between academic staff",
      "Shared student and faculty database models preventing redundant data entry"
    ],
    challenges: [
      {
        title: "Departmental Data Isolation with Shared Core Identity Models",
        description:
          "Ensuring accounting officers, sports coaches, and librarians can manage department-specific data independently while referencing the same unified student and staff directory.",
        solution:
          "Designed clean foreign-key references in MongoDB with department-scoped access tokens, ensuring sports staff cannot view billing data and library staff cannot alter athletic records."
      },
      {
        title: "Automated Circulation & Overdue Ledger Calculation",
        description:
          "Handling high-volume library book returns and calculating dynamic late fines based on institutional holiday schedules and loan policies.",
        solution:
          "Engineered transactional Mongoose check-in routines that calculate elapsed days against academic calendar exception tables and post fine items directly to the student ledger."
      }
    ],
    panels: [
      {
        id: "account-panel",
        name: "Account Department Panel",
        role: "Institutional Finance & Fee Management",
        url: "https://account.campuscloud360.com",
        status: "Intended Production Domain (Target Deployment)",
        isVerified: false,
        badge: "FINANCE & BILLING",
        description:
          "The dedicated financial administration portal for configuring course fee schedules, tracking student installment payments, recording scholarships, and generating audited financial receipts.",
        capabilities: [
          "Tuition fee structure setup and academic installment schedules",
          "Student payment intake and instant printable receipt generation",
          "Scholarship and concession adjustment ledgers",
          "Departmental revenue audits and outstanding balance reports"
        ]
      },
      {
        id: "sports-panel",
        name: "Sports Department Panel",
        role: "Athletics & Campus Facilities Management",
        url: "https://sports.campuscloud360.com",
        status: "Intended Production Domain (Target Deployment)",
        isVerified: false,
        badge: "ATHLETICS & FACILITIES",
        description:
          "The specialized athletic management dashboard for organizing college teams, scheduling practice sessions, coordinating inter-institutional matches, and tracking sporting equipment inventory.",
        capabilities: [
          "Athletic team roster and student player credential management",
          "Campus sports ground and gymnasium reservation calendar",
          "Equipment checkout, return verification, and condition auditing",
          "Tournament schedule tracking and achievement archives"
        ]
      },
      {
        id: "library-panel",
        name: "Library Department Panel",
        role: "Media Resources & Circulation Control",
        url: "https://library.campuscloud360.com",
        status: "Intended Production Domain (Target Deployment)",
        isVerified: false,
        badge: "LIBRARY CIRCULATION",
        description:
          "The comprehensive library information portal for indexing books by ISBN/accession numbers, automating student issue/return workflows, and calculating overdue library fines.",
        capabilities: [
          "Book accession indexing with author, genre, and edition tags",
          "Fast student barcode circulation (Issue, Return, Renewal)",
          "Automated overdue fine computation and payment tracking",
          "Lost book status management and library inventory audits"
        ]
      }
    ],
    architecture: {
      overview:
        "A modular departmental platform architecture where three dedicated department frontends interface with an Express API backend, sharing unified core student records while enforcing department boundary isolation.",
      layers: [
        {
          layer: "Departmental Client Tier",
          details:
            "Three dedicated React panels (Account, Sports, Library) styled with unified institutional design tokens and dashboard matrices."
        },
        {
          layer: "Scoped API Layer",
          details:
            "Express.js REST endpoints with department-scoped authorization middleware validating user credentials."
        },
        {
          layer: "Shared Identity Database",
          details:
            "Centralized MongoDB collections for Students, Faculty, and Terms shared across all departments."
        },
        {
          layer: "Departmental Data Stores",
          details:
            "Isolated collections for Fee Invoices, Sports Rosters/Equipment, and Library Catalog/Circulation."
        }
      ],
      workflow:
        "Department Officers (Account/Sports/Library) ──▶ Department-Scoped Auth ──▶ Express REST API ──▶ Unified Student Models + Isolated Department Collections"
    },
    systemPipeline: [
      { step: "01", name: "Account Portal", tech: "account.campuscloud360.com" },
      { step: "02", name: "Sports Portal", tech: "sports.campuscloud360.com" },
      { step: "03", name: "Library Portal", tech: "library.campuscloud360.com" },
      { step: "04", name: "Shared Identity", tech: "Express REST + MongoDB" }
    ],
    liveUrl: "https://account.campuscloud360.com",
    githubUrl: "https://github.com/Dev22R"
  }
];
