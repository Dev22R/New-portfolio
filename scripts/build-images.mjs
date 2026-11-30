import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { projectsData } from "../src/data/portfolio.js";

const PUBLIC_DIR = path.resolve("public");
const OUTPUT_PUBLIC_DIR = path.join(PUBLIC_DIR, "optimized-projects");
const MANIFEST_PATH = path.resolve("src/generated/gallery-manifest.json");
const TARGET_WIDTHS = [640, 1024, 1600];
const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);

function toKebabCase(fileName) {
  const base = path.basename(fileName, path.extname(fileName));
  return base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getOrderedFiles(folderPath, project) {
  if (project.loginOnly) {
    const allowed = Array.isArray(project.allowedImages) ? project.allowedImages : [];
    return allowed.filter((fileName) => {
      const fullPath = path.join(folderPath, fileName);
      if (!fs.existsSync(fullPath)) {
        console.warn(`[images:build] Missing allow-listed file: ${fullPath}`);
        return false;
      }
      return true;
    });
  }

  if (!fs.existsSync(folderPath)) {
    return [];
  }

  const allFiles = fs
    .readdirSync(folderPath, { withFileTypes: true })
    .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name);

  const orderList = Array.isArray(project.imageOrder) ? project.imageOrder : [];
  const orderMap = new Map(orderList.map((name, idx) => [name, idx]));

  return allFiles.sort((a, b) => {
    const idxA = orderMap.has(a) ? orderMap.get(a) : Number.MAX_SAFE_INTEGER;
    const idxB = orderMap.has(b) ? orderMap.get(b) : Number.MAX_SAFE_INTEGER;
    if (idxA !== idxB) return idxA - idxB;
    return a.localeCompare(b);
  });
}

async function processProject(project) {
  const folder = project.imageFolder;
  if (!folder) {
    return {
      id: project.id,
      imageFolder: null,
      loginOnly: Boolean(project.loginOnly),
      slides: []
    };
  }

  const sourceDir = path.join(PUBLIC_DIR, folder);
  const files = getOrderedFiles(sourceDir, project);
  const projectOutDir = path.join(OUTPUT_PUBLIC_DIR, project.id);

  fs.rmSync(projectOutDir, { recursive: true, force: true });
  fs.mkdirSync(projectOutDir, { recursive: true });

  const slides = [];

  for (let index = 0; index < files.length; index += 1) {
    const fileName = files[index];
    const inputPath = path.join(sourceDir, fileName);
    const kebab = toKebabCase(fileName) || `slide-${index + 1}`;

    // .rotate() normalizes orientation and strips EXIF/GPS metadata by default (no .withMetadata()).
    const baseImage = sharp(inputPath).rotate();
    const meta = await baseImage.metadata();
    const origWidth = meta.width || 1280;
    const origHeight = meta.height || 720;

    const widths = TARGET_WIDTHS.filter((w) => w <= origWidth);
    if (widths.length === 0) {
      widths.push(origWidth);
    }

    const variants = [];
    for (const width of widths) {
      const height = Math.round((origHeight * width) / origWidth);
      const webpName = `${kebab}-${width}w.webp`;
      const avifName = `${kebab}-${width}w.avif`;

      await sharp(inputPath)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82, effort: 4 })
        .toFile(path.join(projectOutDir, webpName));

      await sharp(inputPath)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .avif({ quality: 65, effort: 4 })
        .toFile(path.join(projectOutDir, avifName));

      variants.push({
        width,
        height,
        webp: `/optimized-projects/${project.id}/${webpName}`,
        avif: `/optimized-projects/${project.id}/${avifName}`
      });
    }

    const blurBuffer = await sharp(inputPath)
      .rotate()
      .resize({ width: 24, withoutEnlargement: true })
      .webp({ quality: 40 })
      .toBuffer();

    const orientation =
      project.imageOrientations?.[fileName] || (origWidth >= origHeight ? "desktop" : "mobile");

    const alt =
      project.imageAlt?.[fileName] || `${project.title} - screen preview, ${orientation} view`;

    const fallbackVariant = variants[Math.min(1, variants.length - 1)] || variants[0];

    slides.push({
      id: `${project.id}-${kebab}`,
      fileName,
      slug: kebab,
      alt,
      orientation,
      width: origWidth,
      height: origHeight,
      blurDataUrl: `data:image/webp;base64,${blurBuffer.toString("base64")}`,
      src: fallbackVariant.webp,
      srcSet: variants.map((v) => `${v.webp} ${v.width}w`).join(", "),
      avifSrcSet: variants.map((v) => `${v.avif} ${v.width}w`).join(", "),
      variants
    });
  }

  return {
    id: project.id,
    imageFolder: folder,
    loginOnly: Boolean(project.loginOnly),
    slides
  };
}

async function main() {
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
  fs.mkdirSync(OUTPUT_PUBLIC_DIR, { recursive: true });

  const manifest = {};
  for (const project of projectsData) {
    const entry = await processProject(project);
    manifest[project.id] = entry;
    console.log(
      `[images:build] ${project.id}: ${entry.slides.length} slide(s) processed${
        entry.loginOnly ? " (loginOnly whitelist)" : ""
      }`
    );
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`[images:build] Manifest written to ${path.relative(process.cwd(), MANIFEST_PATH)}`);
}

main().catch((err) => {
  console.error("[images:build] Failed:", err);
  process.exit(1);
});
