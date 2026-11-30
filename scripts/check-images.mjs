import fs from "node:fs";
import path from "node:path";
import { projectsData } from "../src/data/portfolio.js";

const PUBLIC_DIR = path.resolve("public");
const MANIFEST_PATH = path.resolve("src/generated/gallery-manifest.json");
const CODE_DIRS = [path.resolve("src"), path.resolve("index.html")];

const errors = [];

// 1. Ensure loginOnly projects have ONLY allow-listed files in their public/ folder
for (const project of projectsData) {
  if (!project.loginOnly) continue;

  const allowed = new Set(Array.isArray(project.allowedImages) ? project.allowedImages : []);
  if (allowed.size === 0) {
    errors.push(`loginOnly project "${project.id}" has an empty allowedImages list.`);
  }

  if (project.imageFolder) {
    const folderPath = path.join(PUBLIC_DIR, project.imageFolder);
    if (fs.existsSync(folderPath)) {
      const files = fs
        .readdirSync(folderPath, { withFileTypes: true })
        .filter((e) => e.isFile())
        .map((e) => e.name);

      for (const file of files) {
        if (!allowed.has(file)) {
          errors.push(
            `SECURITY VIOLATION: public/${project.imageFolder}/${file} is not in allowedImages for loginOnly project "${project.id}". Move it to private-assets/.`
          );
        }
      }
    }
  }
}

// 2. Ensure private-assets is never referenced in app code or HTML
function scanForPrivateAssets(targetPath) {
  if (!fs.existsSync(targetPath)) return;
  const stat = fs.statSync(targetPath);
  if (stat.isDirectory()) {
    for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
      if (entry.name.endsWith(".test.js") || entry.name.endsWith(".test.jsx")) continue;
      scanForPrivateAssets(path.join(targetPath, entry.name));
    }
    return;
  }

  const content = fs.readFileSync(targetPath, "utf8");
  if (content.includes("private-assets")) {
    errors.push(
      `SECURITY VIOLATION: "private-assets" is referenced in ${path.relative(process.cwd(), targetPath)}`
    );
  }
}

for (const target of CODE_DIRS) {
  scanForPrivateAssets(target);
}

// 3. Ensure generated manifest exists and loginOnly projects only contain allowedImages
if (!fs.existsSync(MANIFEST_PATH)) {
  errors.push('Missing generated manifest at src/generated/gallery-manifest.json. Run "npm run images:build".');
} else {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  for (const project of projectsData) {
    const entry = manifest[project.id];
    if (!entry) {
      errors.push(`Project "${project.id}" is missing from gallery-manifest.json.`);
      continue;
    }
    if (project.loginOnly) {
      const allowed = new Set(project.allowedImages || []);
      for (const slide of entry.slides || []) {
        if (!allowed.has(slide.fileName)) {
          errors.push(
            `SECURITY VIOLATION: Manifest for loginOnly project "${project.id}" includes disallowed file "${slide.fileName}".`
          );
        }
      }
    }
  }
}

if (errors.length > 0) {
  console.error("[images:check] FAILED:");
  for (const err of errors) {
    console.error("  -", err);
  }
  process.exit(1);
}

console.log("[images:check] Passed all safety and manifest checks.");
