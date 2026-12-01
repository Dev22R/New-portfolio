/**
 * Central Portfolio Content Configuration
 * ---------------------------------------------------------------------------
 * Single source of truth for all text, projects, experience, education,
 * skills, achievements, and contact details across the site, /resume, and PDF.
 */

export const siteConfig = {
  siteUrl:
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_SITE_URL) ||
    "https://devendra-mukati.vercel.app",
  apiUrl: (
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_API_URL) ||
    ""
  ).replace(/\/+$/, ""),
  web3FormsKey:
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_WEB3FORMS_KEY) ||
    "",
  ogImagePath: "/og-image.png",
  resumePdfPath: "/Devendra_Mukati_Resume.pdf",
  resumeFileName: "Devendra_Mukati_Resume.pdf"
};

export const personalData = {
  name: "Devendra Mukati",
  shortName: "Devendra",
  initials: "DM",
  role: "MERN Stack Developer",
  valueProposition:
    "MERN Stack Developer with hands-on experience across the frontend and backend of live, production-grade applications.",
  status: "MERN Stack Developer @ Acore IT Hub Pvt Limited · Looking for a new opportunity",
  isAvailable: true,
  location: "Indore, Madhya Pradesh, India",
  timezone: "IST (UTC+5:30)",
  photoUrl: "/profile/WhatsApp%20Image%202026-12-01%20at%2011.08.55%20AM.jpeg",
  photoAlt: "Devendra Mukati — MERN Stack Developer",
  idCardUrl: "/profile/WhatsApp%20Image%202026-11-30%20at%204.47.04%20PM.jpeg",
  idCardAlt: "Devendra Mukati — Acore IT Hub Company ID Card",
  bio: [
    "MERN Stack Developer with hands-on experience across the frontend and backend of live, production-grade applications. Comfortable owning a feature end to end — from building responsive React interfaces to designing REST APIs and role-based access systems.",
    "Currently working at Acore IT Hub Pvt Limited on multi-panel platforms spanning real estate, agri-tech, educational SaaS, and sales and referral systems, including recent experience integrating GenAI capabilities into API workflows. Actively looking for a new opportunity."
  ],
  lookingFor:
    "Currently working as a MERN Stack Developer at Acore IT Hub Pvt Limited, and actively looking for a new opportunity in full-time MERN Stack / Full Stack engineering roles.",
  coreStack: [
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "JWT & OAuth",
    "GenAI"
  ],
  languages: [
    { name: "English", level: "Professional Working Proficiency" },
    { name: "Hindi", level: "Native" }
  ],
  achievements: [
    "Contributed to 4+ live, production applications across real estate, agri-tech, education, and sales domains within the first year of professional experience.",
    "Built and shipped multi-panel systems with permission-based access control on multiple platforms."
  ],
  contact: {
    email: "devendramukati63425@gmail.com",
    phone: "6268443063",
    linkedin: "https://www.linkedin.com/in/devendra-mukati-b4900b324/",
    twitter: "https://x.com/devendramukati"
  }
};

export const projectsData = [
  {
    id: "gharzo-reality",
    slug: "gharzo-reality",
    title: "Gharzo-Reality",
    category: "Property Rental Platform",
    role: "MERN Stack Developer",
    duration: "Acore IT Hub Pvt Limited (2026)",
    shortDescription:
      "Property rental platform with a public user website, an admin panel, and a permission-based sub-admin panel secured with JWT authentication.",
    screenshot: "", // [ADD: Screenshot image path for Gharzo-Reality]
    imageFolder: "gharzo",
    loginOnly: false,
    imageOrder: [
      "Screenshot 2026-11-30 163321.png",
      "Screenshot 2026-11-30 163438.png",
      "Screenshot 2026-11-30 163504.png",
      "Screenshot 2026-11-30 163522.png",
      "Screenshot 2026-11-30 163552.png",
      "Screenshot 2026-11-30 163650.png",
      "Screenshot 2026-11-30 163837.png",
      "Screenshot 2026-11-30 163844.png",
      "Screenshot 2026-11-30 163732.png",
      "Screenshot 2026-11-30 163759.png"
    ],
    imageOrientations: {
      "Screenshot 2026-11-30 163844.png": "desktop"
    },
    imageAlt: {
      "Screenshot 2026-11-30 163321.png": "Gharzo Reality - homepage hero and property search bar, desktop view",
      "Screenshot 2026-11-30 163438.png": "Gharzo Reality - smart property search and mobile app showcase banner, desktop view",
      "Screenshot 2026-11-30 163504.png": "Gharzo Reality - featured residential projects carousel, desktop view",
      "Screenshot 2026-11-30 163522.png": "Gharzo Reality - property inquiry lead capture form, desktop view",
      "Screenshot 2026-11-30 163552.png": "Gharzo Reality - phone number login modal, desktop view",
      "Screenshot 2026-11-30 163650.png": "Gharzo Reality - multi-step post property details form, desktop view",
      "Screenshot 2026-11-30 163732.png": "Gharzo Reality - Admin and Subadmin workspace sign-in screen, desktop view",
      "Screenshot 2026-11-30 163759.png": "Gharzo Reality - GharZo workspace authentication card, desktop view",
      "Screenshot 2026-11-30 163837.png": "Gharzo Reality - franchise partner landing banner, desktop view",
      "Screenshot 2026-11-30 163844.png": "Gharzo Reality - franchise information request form, desktop view"
    },
    problem:
      "Renters needed fast property discovery and filtering, while administrators and sub-admins required separate operational panels with strict permission-based access control.",
    solution:
      "Built and maintained a three-panel MERN platform (user website, admin panel, and sub-admin panel) connected via REST APIs and secured with JWT-based role authentication and granular sub-admin permissions.",
    result:
      "Shipped three live connected portals (gharzo-reality.com, admin.gharzoreality.com, subadmin.gharzoreality.com) serving real-time property data across the platform.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT"
    ],
    features: [
      "Built and maintained a property rental platform with a public user website, an admin panel, and a sub-admin panel",
      "Developed property listing, search, and filtering features on the user website to help renters find relevant properties quickly",
      "Implemented a fully permission-based access model for the sub-admin panel, allowing granular control over what sub-admins can view and manage",
      "Built REST APIs connecting the user, admin, and sub-admin panels for consistent, real-time property data across the platform",
      "Worked with JWT-based authentication to secure role-specific access across all three panels"
    ],
    portals: [
      {
        name: "Public User Website",
        url: "https://gharzo-reality.com",
        status: "Live",
        description: "Property listing, search, and filtering interface for renters."
      },
      {
        name: "Admin Panel",
        url: "https://admin.gharzoreality.com",
        status: "Live",
        description: "Central management panel for listings, users, and platform operations."
      },
      {
        name: "Sub-Admin Panel",
        url: "https://subadmin.gharzoreality.com",
        status: "Live",
        description: "Permission-based operational panel with granular access controls."
      }
    ],
    liveUrl: "https://gharzo-reality.com"
  },
  {
    id: "agriebook-hub",
    slug: "agriebook-hub",
    title: "Agriebookhub",
    category: "Agri-Tech Digital Platform",
    role: "MERN Stack Developer",
    duration: "Acore IT Hub Pvt Limited (2026)",
    shortDescription:
      "Farmer-focused digital platform spanning four panels — user, admin, sub-admin, and a dedicated sales web app — with GenAI-powered API workflows.",
    screenshot: "", // [ADD: Screenshot image path for Agriebookhub]
    imageFolder: "agriebook",
    loginOnly: false,
    imageOrder: [
      "Screenshot 2026-11-30 163858.png",
      "Screenshot 2026-11-30 163911.png",
      "Screenshot 2026-11-30 163924.png",
      "Screenshot 2026-11-30 163949.png",
      "Screenshot 2026-11-30 164028.png",
      "Screenshot 2026-11-30 164103.png",
      "Screenshot 2026-11-30 164119.png",
      "Screenshot 2026-11-30 164132.png",
      "Screenshot 2026-11-30 164150.png",
      "Screenshot 2026-11-30 164224.png",
      "Screenshot 2026-11-30 164243.png",
      "Screenshot 2026-11-30 164305.png",
      "Screenshot 2026-11-30 164319.png"
    ],
    imageAlt: {
      "Screenshot 2026-11-30 163858.png": "AgriEbook Hub - public landing page hero section, desktop view",
      "Screenshot 2026-11-30 163911.png": "AgriEbook Hub - AI Crop Doctor smart diagnosis feature preview, desktop view",
      "Screenshot 2026-11-30 163924.png": "AgriEbook Hub - farmer and expert OTP sign-in page, desktop view",
      "Screenshot 2026-11-30 163949.png": "AgriEbook Hub - authenticated farmer portal home dashboard, desktop view",
      "Screenshot 2026-11-30 164028.png": "AgriEbook Hub - Krishi AI Crop Doctor image upload diagnosis page, desktop view",
      "Screenshot 2026-11-30 164103.png": "AgriEbook Hub - field weather forecast and air quality dashboard, desktop view",
      "Screenshot 2026-11-30 164119.png": "AgriEbook Hub - multilingual agricultural e-books catalog, desktop view",
      "Screenshot 2026-11-30 164132.png": "AgriEbook Hub - embedded PDF e-book reader with page controls, desktop view",
      "Screenshot 2026-11-30 164150.png": "AgriEbook Hub - educational farming video player and discussion board, desktop view",
      "Screenshot 2026-11-30 164224.png": "AgriEbook Hub - farmer community channels and live chat dashboard, desktop view",
      "Screenshot 2026-11-30 164243.png": "AgriEbook Hub - Admin portal login screen, desktop view",
      "Screenshot 2026-11-30 164305.png": "AgriEbook Hub - Subadmin portal login screen, desktop view",
      "Screenshot 2026-11-30 164319.png": "AgriEbook Hub - Sales Executive portal login screen, desktop view"
    },
    problem:
      "Farmers needed accessible digital learning resources and expert services, while internal admin, sub-admin, and sales teams required dedicated, role-tailored workflows.",
    solution:
      "Built four connected panels with role-based access, developed backend APIs powering the farmer portal and dedicated sales web app, and integrated GenAI capabilities into platform workflows.",
    result:
      "Deployed four live portals (agriebookhub.com, admin, sub-admin, and sales) enabling independent lead management for sales and GenAI-enhanced content delivery.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "GenAI Integration"
    ],
    features: [
      "Built a farmer-expert platform with four distinct panels: user, admin, sub-admin, and sales, including a dedicated web app for the sales team",
      "Developed and implemented backend APIs powering the farmer-facing portal, connecting it with digital learning resources and services",
      "Integrated GenAI-based capabilities into platform workflows to enhance content delivery and user interactions",
      "Worked on the sales panel's dedicated web app, enabling the sales team to manage leads and operations independently",
      "Collaborated on role-based access across panels so admins, sub-admins, and sales teams each get a tailored experience"
    ],
    portals: [
      {
        name: "Farmer User Portal",
        url: "https://agriebookhub.com",
        status: "Live",
        description: "Farmer-facing portal for digital learning resources and services."
      },
      {
        name: "Admin Panel",
        url: "https://admin.agriebookhub.com",
        status: "Live",
        description: "Central administration for content, users, and platform operations."
      },
      {
        name: "Sub-Admin Panel",
        url: "https://subadamin.agriebookhub.com",
        status: "Live",
        description: "Role-scoped moderation and support panel."
      },
      {
        name: "Sales Panel Web App",
        url: "https://sales.agriebookhub.com",
        status: "Live",
        description: "Dedicated web app for the sales team to manage leads and operations."
      }
    ],
    liveUrl: "https://agriebookhub.com"
  },
  {
    id: "campuscloud360",
    slug: "campuscloud360",
    title: "CampusCloud 360",
    category: "Educational SaaS Platform",
    role: "MERN Stack Developer",
    duration: "Acore IT Hub Pvt Limited (2026)",
    shortDescription:
      "Complete educational SaaS platform with dedicated Account, Sports, and Library department panels built across frontend and backend.",
    screenshot: "", // [ADD: Screenshot image path for CampusCloud 360]
    imageFolder: "campus/account",
    loginOnly: true,
    allowedImages: ["Screenshot 2026-11-30 165212.png"],
    imageOrder: ["Screenshot 2026-11-30 165212.png"],
    imageAlt: {
      "Screenshot 2026-11-30 165212.png": "CampusCloud 360 - Account Admin portal login screen, desktop view"
    },
    problem:
      "Academic institutions needed separate, purpose-built panels for finance, athletics, and library staff instead of a single overcrowded admin interface.",
    solution:
      "Developed the Account, Sports, and Library department panels across both React frontend and Node/Express/MongoDB backend with dedicated operational modules for each department.",
    result:
      "Delivered three live department portals (account.campuscloud360.com, sports.campuscloud360.com, library.campuscloud360.com) streamlining daily campus operations.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs"
    ],
    features: [
      "Worked on a complete educational SaaS platform with separate department panels, handling both frontend and backend development",
      "Account Department Panel: Built and managed modules for fees collection, bank transactions, and overall account department operations",
      "Sports Department Panel: Built and managed the panel for all sports-related data and activities handled by the sports department",
      "Library Department Panel: Built and managed the panel used by the library department to run its day-to-day operations"
    ],
    portals: [
      {
        name: "Account Department Panel",
        url: "https://account.campuscloud360.com",
        status: "Live",
        description: "Fees collection, bank transactions, and account department operations."
      },
      {
        name: "Sports Department Panel",
        url: "https://sports.campuscloud360.com",
        status: "Live",
        description: "Sports data, schedules, and department activities management."
      },
      {
        name: "Library Department Panel",
        url: "https://library.campuscloud360.com",
        status: "Live",
        description: "Day-to-day library cataloging and circulation operations."
      }
    ],
    liveUrl: "https://account.campuscloud360.com"
  },
  {
    id: "immpact-tech",
    slug: "immpact-tech",
    title: "Immpact.tech",
    category: "Sales & Referral Platform",
    role: "MERN Stack Developer",
    duration: "Acore IT Hub Pvt Limited (2026)",
    shortDescription:
      "Mobile-responsive sales panel and backend REST APIs powering referral tracking, incentive records, and transaction data.",
    screenshot: "", // [ADD: Screenshot image path for Immpact.tech]
    imageFolder: "immpact",
    loginOnly: false,
    imageOrder: [
      "Screenshot 2026-11-30 164745.png",
      "Screenshot 2026-11-30 164759.png",
      "Screenshot 2026-11-30 164914.png",
      "Screenshot 2026-11-30 164947.png",
      "Screenshot 2026-11-30 165006.png",
      "Screenshot 2026-11-30 165053.png",
      "Screenshot 2026-11-30 165106.png"
    ],
    imageAlt: {
      "Screenshot 2026-11-30 164745.png": "Immpact.tech - Sales Executive portal login screen, desktop view",
      "Screenshot 2026-11-30 164759.png": "Immpact.tech - Sales Executive onboarding application form, desktop view",
      "Screenshot 2026-11-30 164914.png": "Immpact.tech - My Referrals dashboard and daily commission calculator, desktop view",
      "Screenshot 2026-11-30 164947.png": "Immpact.tech - sales targets and performance progress dashboard, desktop view",
      "Screenshot 2026-11-30 165006.png": "Immpact.tech - assigned sales tasks and deliverables tracker, desktop view",
      "Screenshot 2026-11-30 165053.png": "Immpact.tech - rewards balance and referral credentials view, desktop view",
      "Screenshot 2026-11-30 165106.png": "Immpact.tech - real-time sales notifications center, desktop view"
    },
    problem:
      "The sales team needed a responsive, reliable portal to track referrals, incentives, and transactions in real time across mobile and desktop devices.",
    solution:
      "Developed the Immpact.tech sales panel end to end — building a mobile-responsive React interface and backend REST APIs for referrals, incentives, and transaction records.",
    result:
      "Launched live at sales.immpact.tech with complete end-to-end data flow for sales referrals, incentives, and transactions.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs"
    ],
    features: [
      "Developed the sales panel of the Immpact.tech platform across both frontend and backend",
      "Built an attractive, fully mobile-responsive user interface for the sales panel",
      "Worked on the panel's complete data flow, including referrals, incentives, and transactions",
      "Developed the backend APIs that power referral tracking, incentive records, and transaction data"
    ],
    portals: [
      {
        name: "Sales Panel",
        url: "https://sales.immpact.tech",
        status: "Live",
        description: "Mobile-responsive sales portal for referrals, incentives, and transactions."
      }
    ],
    liveUrl: "https://sales.immpact.tech"
  }
];

export const experienceData = [
  {
    id: "exp-acore",
    position: "MERN Stack Developer",
    organization: "Acore IT Hub Pvt Limited",
    employmentType: "Full-Time",
    startDate: "April 2026",
    endDate: "Present",
    location: "Indore, Madhya Pradesh, India",
    description:
      "Working as a MERN Stack Developer across multiple live projects, contributing to both frontend interfaces and backend API development.",
    highlights: [
      "Gharzo-Reality: Contributed to a property rental platform with three connected panels — user website, admin panel, and a sub-admin panel built on a fully permission-based access model.",
      "Agriebookhub: Worked on a farmer-focused digital platform spanning four panels — user, admin, sub-admin, and sales — with a dedicated web app for the sales panel; built and implemented APIs, including integration of GenAI-powered features.",
      "CampusCloud 360: Worked on a complete educational SaaS platform, building the account, library, and sports department panels across frontend and backend.",
      "Immpact.tech: Built the sales panel with a mobile-responsive frontend and backend APIs for referrals, incentives, and transactions."
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "JWT",
      "GenAI"
    ]
  },
  {
    id: "exp-webseeder",
    position: "Frontend Developer",
    organization: "Webseeder Technology Pvt Limited",
    employmentType: "Full-Time",
    startDate: "January 2026",
    endDate: "March 2026",
    location: "Indore, Madhya Pradesh, India",
    description:
      "Worked on frontend design and development, building responsive, user-friendly interfaces using React.js.",
    highlights: [
      "Built responsive, user-friendly web interfaces using React.js and modern CSS.",
      "Collaborated on frontend design implementation and component reusability."
    ],
    technologies: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Responsive Web Design"
    ]
  }
];

export const educationData = [
  {
    id: "edu-rgpv",
    degree: "Bachelor of Technology (B.Tech)",
    institution: "Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)",
    location: "Madhya Pradesh, India",
    startYear: "2022",
    endYear: "2026",
    grade: "CGPA: 7.0/10",
    coursework: []
  }
];

export const skillCategories = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages for web applications, type safety, and semantic markup.",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"]
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Building responsive, component-driven interfaces and state management.",
    skills: [
      "React.js",
      "Next.js",
      "Redux",
      "React Hooks",
      "Context API",
      "Bootstrap",
      "Tailwind CSS",
      "Material-UI",
      "Responsive Web Design"
    ]
  },
  {
    id: "backend",
    title: "Backend",
    description: "Designing RESTful APIs, authentication flows, and modular server architecture.",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "JWT Authentication",
      "OAuth",
      "Middleware Development",
      "Microservices Architecture"
    ]
  },
  {
    id: "databases",
    title: "Databases",
    description: "NoSQL schema modeling, Mongoose ODM, and query performance tuning.",
    skills: [
      "MongoDB (NoSQL)",
      "Mongoose ODM",
      "Database Optimization",
      "Query Performance Tuning",
      "Schema Design"
    ]
  },
  {
    id: "tools",
    title: "Tools",
    description: "Version control, API testing, UI collaboration, and code quality tooling.",
    skills: [
      "Git",
      "GitLab",
      "Postman",
      "VS Code",
      "Figma",
      "npm",
      "Yarn",
      "ESLint",
      "Prettier"
    ]
  },
  {
    id: "practices",
    title: "Practices",
    description: "Engineering workflows, architecture patterns, and AI API integration.",
    skills: [
      "Agile/Scrum",
      "MVC Architecture",
      "RESTful API Design",
      "Code Reviews",
      "API Documentation",
      "GenAI"
    ]
  }
];
