export const projectsData = [
  {
    id: "agriebook-hub",
    slug: "agriebook-hub",
    title: "AgriEbook Hub",
    category: "Full Stack Web Application",
    badge: "Featured Production System",
    architectureBadge: "DISTRIBUTED EVENT-DRIVEN CLUSTER",
    systemMetrics: [
      { label: "CORE PROTOCOL", value: "HTTP/REST + Socket.IO" },
      { label: "DATA SCHEMA", value: "MongoDB Compound Shards" },
      { label: "LATENCY TARGET", value: "<100ms Bi-directional" }
    ],
    architectureHighlights: [
      "Bi-directional Socket.IO expert consultation gateway with automated room management",
      "Tiered role-based access control (RBAC) across Farmers, Specialists, and Admins",
      "Multilingual media caching layer delivering seamless streaming on rural bandwidth"
    ],
    systemPipeline: [
      { step: "01", name: "Client Tier", tech: "React 19 + Redux Toolkit" },
      { step: "02", name: "Security Gateway", tech: "Express REST + JWT Auth" },
      { step: "03", name: "Real-Time Bus", tech: "Socket.IO Cluster" },
      { step: "04", name: "Data Tier", tech: "MongoDB Atlas + FCM" }
    ],
    description:
      "A digital agriculture learning platform connecting farmers with agricultural knowledge, ebooks, educational videos, audio content, and expert guidance.",
    problemSolved:
      "Bridged the digital divide for agricultural communities by consolidating fragmented agronomy research, multilingual educational media, and direct real-time agronomist consultations into a unified, high-performance web platform.",
    features: [
      "Intuitive Admin Dashboard for comprehensive content and user lifecycle control",
      "Ebook and rich educational media management (PDFs, video streams, audio content)",
      "Farmer and verified agronomy expert profile and credential management",
      "Tiered subscription management with access control boundaries",
      "AI Crop Doctor module integration for symptom diagnosis guidance",
      "Real-time expert consultation channels via WebSockets / Socket.IO",
      "Instant push notifications powered by Firebase Cloud Messaging"
    ],
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Firebase"
    ],
    myContribution:
      "Architected the full-stack system from ground up: designed the relational MongoDB schemas for educational assets, engineered the RESTful API endpoints with Express, implemented Redux Toolkit state slices, and set up bi-directional Socket.IO communication for live consultation.",
    githubUrl: "#", // Editable: replace with actual repo URL
    liveUrl: "#", // Editable: replace with actual deployment URL
    caseStudy: {
      client: "Agricultural Education Initiative",
      role: "Lead Full Stack Engineer",
      duration: "Multi-month Engineering Cycle",
      architecture: [
        {
          layer: "Client Tier",
          details: "React 19 SPA built on Vite, with Tailwind CSS utility styling and Redux Toolkit for caching content catalogues and session authentication."
        },
        {
          layer: "API Gateway & Server",
          details: "Express.js REST API with rate-limiting, centralized JWT authorization middleware, and automated request validation pipelines."
        },
        {
          layer: "Real-Time Layer",
          details: "Socket.IO server rooms handling real-time consult messages between farmers and specialists with reconnection handling."
        },
        {
          layer: "Data & Storage",
          details: "MongoDB cluster with optimized compound indices on topic taxonomy and user bookmarks, coupled with Firebase Cloud Messaging."
        }
      ],
      keyChallenges: [
        "Delivering smooth performance and fast asset rendering even under constrained rural bandwidth.",
        "Managing dual persona authorization (Farmer vs Verified Expert vs Master Administrator) with granular route protection."
      ],
      outcomes: [
        "Unified access to hundreds of verified agronomy publications in clean digital format.",
        "Zero-latency real-time chat interactions between farmers and agricultural experts."
      ]
    }
  },
  {
    id: "art-by-radhika",
    slug: "art-by-radhika",
    title: "Art by Radhika",
    category: "Booking Management Platform",
    badge: "Commercial Client Project",
    architectureBadge: "TRANSACTIONAL STATE MACHINE",
    systemMetrics: [
      { label: "PAYMENT RAILS", value: "Razorpay HMAC-SHA256" },
      { label: "LOCKING ENGINE", value: "Redis Atomic Holds" },
      { label: "ERROR MARGIN", value: "0% Double-Booking" }
    ],
    architectureHighlights: [
      "Atomic appointment calendar slot locking preventing high-demand race conditions",
      "Crypto HMAC webhook reconciliation with idempotent transaction ledgers",
      "Sub-second Redis availability lookups for wedding seasonal traffic peaks"
    ],
    systemPipeline: [
      { step: "01", name: "Schedule UI", tech: "Calendar Matrix + Time Slots" },
      { step: "02", name: "Mutex Lock", tech: "Redis Atomic Key Reservation" },
      { step: "03", name: "Escrow Gateway", tech: "Razorpay Payment Gateway" },
      { step: "04", name: "Verification", tech: "Crypto Webhook Reconciliation" }
    ],
    description:
      "A mehndi artist booking and management platform designed to manage customer inquiries, bookings, wedding packages, and artist services.",
    problemSolved:
      "Replaced chaotic manual messaging and double-booking risks with an automated reservation workflow featuring calendar synchronization, tiered bridal packages, and secure deposit processing.",
    features: [
      "Secure customer authentication & session management using JWT",
      "Dynamic inquiry intake pipeline with date availability verification",
      "End-to-end booking lifecycle management and status tracking",
      "Support for multiple service geographic zones and travel tiers",
      "Custom wedding packages with dynamic pricing calculations",
      "Integrated online payments and deposit escrow via Razorpay",
      "High-speed session caching and rate-limiting powered by Redis"
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Redis",
      "Razorpay",
      "Tailwind CSS"
    ],
    myContribution:
      "Designed the complete booking state machine, payment webhook reconciliation routines using Razorpay HMAC crypto verification, and an intuitive customer appointment booking calendar interface.",
    githubUrl: "#",
    liveUrl: "#",
    caseStudy: {
      client: "Art by Radhika Bridal Studio",
      role: "Full Stack Engineer & Solution Architect",
      duration: "Design & Full Stack Development",
      architecture: [
        {
          layer: "Frontend Interface",
          details: "React calendar scheduling interface with date-picker constraints, custom package configurator, and instant price recalculation."
        },
        {
          layer: "Backend Business Logic",
          details: "Node.js & Express server handling appointment slot locking with atomic database updates to prevent concurrent double-booking."
        },
        {
          layer: "Payments & Webhooks",
          details: "Razorpay order creation, client checkout integration, and asynchronous webhook handler to verify transaction authenticity."
        },
        {
          layer: "Caching & Sessions",
          details: "Redis store for rapid availability checks and temporary appointment reservation holds."
        }
      ],
      keyChallenges: [
        "Preventing race conditions when multiple customers attempt booking the same date for wedding seasons.",
        "Handling payment drop-offs and expiring unpaid slots cleanly without locking calendar dates."
      ],
      outcomes: [
        "Eliminated 100% of booking overlap errors.",
        "Automated booking confirmations and receipt generation."
      ]
    }
  },
  {
    id: "gharzo",
    slug: "gharzo",
    title: "Gharzo",
    category: "Real Estate Application",
    badge: "Property Tech Solution",
    architectureBadge: "GEOSPATIAL CATALOGUE ENGINE",
    systemMetrics: [
      { label: "QUERY ENGINE", value: "MongoDB Aggregations" },
      { label: "STATE LAYER", value: "Modular React Filters" },
      { label: "SEARCH LATENCY", value: "~45ms Query Budget" }
    ],
    architectureHighlights: [
      "Multi-faceted compound filtering across price bands, amenities, and localities",
      "Normalized schema design with indexed query paths for rapid attribute lookup",
      "Lightweight responsive property viewer with lazy-loaded media assets"
    ],
    systemPipeline: [
      { step: "01", name: "Filter Grid", tech: "React Compound Search Drawer" },
      { step: "02", name: "Query Normalizer", tech: "Express REST Query Parser" },
      { step: "03", name: "Index Matcher", tech: "MongoDB Compound Index" },
      { step: "04", name: "Media Showcase", tech: "Optimized Asset Delivery" }
    ],
    description:
      "A real estate management solution with dedicated interfaces for managing property-related information, listings, and operations.",
    problemSolved:
      "Simplified property discovery and agency portfolio management through structured search filters, geospatial metadata, and comprehensive agent administrative tools.",
    features: [
      "Dedicated management interfaces for property owners and real estate agents",
      "Categorized property listings (Commercial, Residential, Rental, Plots)",
      "Multi-criteria filtering by pricing, locality, square footage, and amenities",
      "Structured image galleries and property feature specification matrices",
      "Direct inquiry connection between prospective buyers and listing brokers",
      "RESTful API architecture handling complex multi-criteria MongoDB queries"
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS"
    ],
    myContribution:
      "Developed the modular React property showcase views, built the server-side aggregation pipelines for property attribute filtering, and designed the normalized database schemas for agents and properties.",
    githubUrl: "#",
    liveUrl: "#",
    caseStudy: {
      client: "Gharzo Real Estate Platform",
      role: "Full Stack Web Developer",
      duration: "Full Stack Implementation",
      architecture: [
        {
          layer: "Frontend Experience",
          details: "Modular React component architecture with reusable card grids, filter drawers, and dynamic photo viewers."
        },
        {
          layer: "API Services",
          details: "Express API with flexible query string parsing supporting range filtering, regex searching, and pagination."
        },
        {
          layer: "Database",
          details: "MongoDB collections with compound indexes on locality, price tiers, and property category for rapid query execution."
        }
      ],
      keyChallenges: [
        "Optimizing multi-faceted search queries across dozens of property attributes without database performance bottlenecks."
      ],
      outcomes: [
        "Created an intuitive and lightweight real estate catalogue experience that renders listings instantly."
      ]
    }
  },
  {
    id: "livekit-application",
    slug: "livekit-application",
    title: "LiveKit Real-Time Communication",
    category: "Real-Time Communication",
    badge: "WebRTC & Media Protocol",
    architectureBadge: "WEBRTC MEDIA PIPELINE",
    systemMetrics: [
      { label: "SFU ENGINE", value: "LiveKit Distributed Mesh" },
      { label: "TOKEN SERVICE", value: "JWT Scoped Grants" },
      { label: "STREAM LATENCY", value: "<80ms Peer-to-Peer" }
    ],
    architectureHighlights: [
      "Sub-100ms ultra low-latency WebRTC video & audio media routing",
      "Server-side cryptographic token generation with scoped channel permissions",
      "Dynamic network adaptation with automatic bitrate fallback and track recovery"
    ],
    systemPipeline: [
      { step: "01", name: "Media Device UI", tech: "React Track Attachment" },
      { step: "02", name: "Token Dispenser", tech: "Node.js Signed JWT Grants" },
      { step: "03", name: "SFU Router", tech: "LiveKit Real-Time WebRTC" },
      { step: "04", name: "Adaptive Bitrate", tech: "Bandwidth State Machine" }
    ],
    description:
      "A real-time one-to-one communication application leveraging LiveKit infrastructure for low-latency, crystal-clear audio and video streams.",
    problemSolved:
      "Engineered reliable, peer-to-peer real-time video and audio communication with instant room orchestration, resilient token authorization, and dynamic network adaptation.",
    features: [
      "One-to-one ultra-low latency WebRTC video & audio streaming",
      "Server-side LiveKit access token generation with cryptographically signed grants",
      "Participant state synchronization (mute/unmute audio, toggle camera, screen sharing)",
      "Clean connection state indicators (connecting, connected, reconnecting, disconnected)",
      "Room lifecycle management and automated participant cleanup",
      "Minimalist, distraction-free modern video calling interface"
    ],
    technologies: [
      "React",
      "Node.js",
      "LiveKit",
      "REST APIs",
      "WebRTC",
      "Tailwind CSS"
    ],
    myContribution:
      "Integrated LiveKit Client SDK with React state lifecycles, created the backend token dispenser with Node.js, and constructed responsive media tile layouts with speaker focus and track management.",
    githubUrl: "#",
    liveUrl: "#",
    caseStudy: {
      client: "Interactive Communication Project",
      role: "Frontend & Real-Time Media Developer",
      duration: "Research & Implementation",
      architecture: [
        {
          layer: "Client Media UI",
          details: "React interface binding to local/remote video tracks, managing media devices, and handling camera/mic permissions seamlessly."
        },
        {
          layer: "Auth Token Service",
          details: "Node.js REST endpoint validating user credentials and issuing short-lived LiveKit access tokens with scoped room permissions."
        },
        {
          layer: "Media Server",
          details: "LiveKit SFU (Selective Forwarding Unit) handling real-time WebRTC media routing with bandwidth adaptation."
        }
      ],
      keyChallenges: [
        "Gracefully managing device permission states and audio/video track attachments during abrupt network fluctuations."
      ],
      outcomes: [
        "Sub-100ms streaming latency with adaptive bitrate fallback and robust connection recovery."
      ]
    }
  }
];
