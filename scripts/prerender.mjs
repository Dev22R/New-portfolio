import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { projectsData } from "../src/data/portfolio.js";

const DIST_DIR = path.resolve("dist");
const SSR_DIR = path.resolve("dist-ssr");
const SITE_URL = (process.env.VITE_SITE_URL || "https://devendra-mukati.vercel.app").replace(/\/+$/, "");

const { render } = await import(pathToFileURL(path.join(SSR_DIR, "entry-server.js")).href);
const template = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf8");

const routes = [
  {
    path: "/",
    title: "Devendra Mukati — Full Stack Developer (MERN)",
    description:
      "Full Stack Developer (MERN) in Indore, India building web applications, REST APIs, and role-based dashboards with MongoDB, Express, React, and Node.js."
  },
  {
    path: "/about",
    title: "About — Devendra Mukati",
    description:
      "Learn about Devendra Mukati, a Full Stack Developer (MERN) based in Indore, India building web applications and REST APIs."
  },
  {
    path: "/projects",
    title: "Projects — Devendra Mukati",
    description:
      "Full stack MERN projects built by Devendra Mukati, including Gharzo Reality, AgriEbook Hub, and CampusCloud360."
  },
  ...projectsData.map((p) => ({
    path: `/projects/${p.slug}`,
    title: `${p.title} — Devendra Mukati`,
    description: p.shortDescription.slice(0, 155)
  })),
  {
    path: "/experience",
    title: "Experience & Skills — Devendra Mukati",
    description:
      "Work experience, education, and technical skills of Devendra Mukati across React, Node.js, Express, MongoDB, and deployment tools."
  },
  {
    path: "/contact",
    title: "Contact — Devendra Mukati",
    description:
      "Contact Devendra Mukati for Full Stack MERN Developer roles, internships, or freelance web application projects."
  },
  {
    path: "/resume",
    title: "Resume — Devendra Mukati",
    description:
      "ATS-friendly resume of Devendra Mukati, Full Stack Developer (MERN) in Indore, India."
  }
];

function escapeAttr(str) {
  return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function buildHtmlForRoute({ path: routePath, title, description }) {
  const appHtml = render(routePath);
  const canonical = `${SITE_URL}${routePath === "/" ? "" : routePath}`;
  const ogImage = `${SITE_URL}/og-image.png`;

  let html = template.replace("<!--ssr-outlet-->", appHtml);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeAttr(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeAttr(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`
  );
  html = html.replace(
    /"url":\s*"https:\/\/devendra-mukati\.vercel\.app"/g,
    `"url": "${SITE_URL}"`
  );

  return html;
}

for (const route of routes) {
  const html = buildHtmlForRoute(route);
  if (route.path === "/") {
    fs.writeFileSync(path.join(DIST_DIR, "index.html"), html, "utf8");
  } else {
    const dir = path.join(DIST_DIR, route.path.replace(/^\//, ""));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html, "utf8");
  }
  console.log(`Prerendered ${route.path}`);
}

// Prerender 404.html
const notFoundHtml = buildHtmlForRoute({
  path: "/404",
  title: "Page Not Found — Devendra Mukati",
  description: "The page you are looking for does not exist."
});
fs.writeFileSync(path.join(DIST_DIR, "404.html"), notFoundHtml, "utf8");

// Generate sitemap.xml
const today = new Date().toISOString().split("T")[0];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path === "/" ? "" : r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.path === "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${r.path === "/" ? "1.0" : "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), sitemap, "utf8");

// Generate robots.txt
const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(DIST_DIR, "robots.txt"), robots, "utf8");

// Clean up temporary SSR build output
fs.rmSync(SSR_DIR, { recursive: true, force: true });
console.log("Generated sitemap.xml, robots.txt, and cleaned up dist-ssr.");
