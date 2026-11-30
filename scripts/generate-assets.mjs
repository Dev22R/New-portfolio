import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import {
  personalData,
  skillCategories,
  experienceData,
  projectsData,
  educationData,
  siteConfig
} from "../src/data/portfolio.js";

const PUBLIC_DIR = path.resolve("public");
fs.mkdirSync(PUBLIC_DIR, { recursive: true });

/* -------------------------------------------------------------------------- */
/* 1. ATS-Friendly Single-Column PDF Resume Generator (Pure Node, PDF 1.4)    */
/* -------------------------------------------------------------------------- */

function pdfEscape(str) {
  return String(str)
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === "–" || ch === "—") return "-";
      if (ch === "•" || ch === "·") return "-";
      if (ch === "’" || ch === "‘") return "'";
      if (ch === "“" || ch === "”") return '"';
      return " ";
    })
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text, maxChars) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = "";
  for (const w of words) {
    if (!current) {
      current = w;
    } else if (current.length + 1 + w.length <= maxChars) {
      current += " " + w;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function generateResumePdf() {
  const PAGE_W = 612; // US Letter 8.5in
  const PAGE_H = 792; // 11in
  const MARGIN_X = 48;
  const BOTTOM_Y = 48;

  const pages = [[]];
  let y = PAGE_H - 52;

  const addLine = (text, { font = "F1", size = 10, leading = 14, x = MARGIN_X, color = "0.1 0.1 0.12" } = {}) => {
    if (y < BOTTOM_Y + leading) {
      pages.push([]);
      y = PAGE_H - 52;
    }
    const page = pages[pages.length - 1];
    page.push(`BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm (${pdfEscape(text)}) Tj ET`);
    y -= leading;
  };

  const addRule = () => {
    if (y < BOTTOM_Y + 12) {
      pages.push([]);
      y = PAGE_H - 52;
    }
    const page = pages[pages.length - 1];
    page.push(`0.75 w 0.8 0.8 0.82 RG ${MARGIN_X} ${y + 4} m ${PAGE_W - MARGIN_X} ${y + 4} l S`);
    y -= 10;
  };

  const addHeading = (title) => {
    y -= 6;
    addLine(title.toUpperCase(), { font: "F2", size: 11, leading: 14, color: "0.15 0.29 0.78" });
    addRule();
  };

  const addWrapped = (text, opts = {}) => {
    const maxChars = opts.maxChars || 92;
    for (const line of wrapText(text, maxChars)) {
      addLine(line, opts);
    }
  };

  // Header
  addLine(personalData.name, { font: "F2", size: 20, leading: 24, color: "0.08 0.09 0.11" });
  addLine(personalData.role, { font: "F2", size: 11, leading: 16, color: "0.15 0.29 0.78" });
  addLine(
    `${personalData.location} | ${personalData.contact.email} | GitHub: github.com/Dev22R | ${personalData.contact.phone}`,
    { font: "F1", size: 9, leading: 13, color: "0.35 0.38 0.44" }
  );
  addLine(`LinkedIn: ${personalData.contact.linkedin}`, {
    font: "F1",
    size: 9,
    leading: 13,
    color: "0.35 0.38 0.44"
  });

  // Summary
  addHeading("Summary");
  addWrapped(personalData.bio.join(" "), {
    font: "F1",
    size: 10,
    leading: 14
  });

  // Skills
  addHeading("Skills");
  for (const cat of skillCategories) {
    addWrapped(`${cat.title}: ${cat.skills.join(", ")}`, {
      font: "F1",
      size: 9.5,
      leading: 13.5,
      maxChars: 96
    });
  }

  // Experience
  addHeading("Experience");
  for (const exp of experienceData) {
    addLine(`${exp.position} - ${exp.organization} (${exp.startDate} - ${exp.endDate})`, {
      font: "F2",
      size: 10,
      leading: 14
    });
    addLine(`${exp.employmentType} | ${exp.location}`, {
      font: "F1",
      size: 9,
      leading: 13,
      color: "0.35 0.38 0.44"
    });
    for (const h of exp.highlights) {
      addWrapped(`- ${h}`, { font: "F1", size: 9.5, leading: 13, x: MARGIN_X + 8, maxChars: 90 });
    }
    y -= 4;
  }

  // Projects
  addHeading("Projects");
  for (const proj of projectsData) {
    addLine(`${proj.title} (${proj.role}) - ${proj.liveUrl}`, {
      font: "F2",
      size: 10,
      leading: 14
    });
    addWrapped(`${proj.shortDescription} ${proj.result}`, {
      font: "F1",
      size: 9.5,
      leading: 13,
      x: MARGIN_X + 8,
      maxChars: 90
    });
    addWrapped(`Tech: ${proj.technologies.join(", ")}`, {
      font: "F1",
      size: 9,
      leading: 12.5,
      x: MARGIN_X + 8,
      color: "0.35 0.38 0.44",
      maxChars: 94
    });
    y -= 4;
  }

  // Education
  addHeading("Education");
  for (const edu of educationData) {
    addLine(`${edu.degree} (${edu.startYear} - ${edu.endYear})`, {
      font: "F2",
      size: 10,
      leading: 14
    });
    addLine(`${edu.institution} | ${edu.location} | ${edu.grade}`, {
      font: "F1",
      size: 9.5,
      leading: 13.5
    });
  }

  // Achievements & Languages
  addHeading("Achievements & Languages");
  for (const ach of personalData.achievements) {
    addWrapped(`- ${ach}`, { font: "F1", size: 9.5, leading: 13, x: MARGIN_X + 8, maxChars: 90 });
  }
  addWrapped(
    `Spoken Languages: ${personalData.languages.map((l) => `${l.name} (${l.level})`).join(" | ")}`,
    { font: "F1", size: 9.5, leading: 13.5 }
  );

  // Assemble PDF objects
  const objects = [];
  const addObj = (body) => {
    objects.push(body);
    return objects.length;
  };

  const font1Id = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const font2Id = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");

  const pageIds = [];
  const pagesObjPlaceholderIndex = addObj(""); // reserved

  for (const ops of pages) {
    const stream = ops.join("\n");
    const contentId = addObj(`<< /Length ${Buffer.byteLength(stream, "utf8")} >>\nstream\n${stream}\nendstream`);
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesObjPlaceholderIndex} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 ${font1Id} 0 R /F2 ${font2Id} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  }

  objects[pagesObjPlaceholderIndex - 1] = `<< /Type /Pages /Kids [${pageIds
    .map((id) => `${id} 0 R`)
    .join(" ")}] /Count ${pageIds.length} >>`;

  const catalogId = addObj(`<< /Type /Catalog /Pages ${pagesObjPlaceholderIndex} 0 R >>`);

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  const outPath = path.join(PUBLIC_DIR, siteConfig.resumeFileName);
  fs.writeFileSync(outPath, pdf, "utf8");
  console.log(`Generated ${outPath}`);
}

/* -------------------------------------------------------------------------- */
/* 2. Minimal Pure-Node PNG Generator (OG Image 1200x630 & Apple Touch Icon)  */
/* -------------------------------------------------------------------------- */

function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) {
    c = (c >>> 8) ^ CRC_TABLE[(c ^ buf[i]) & 0xff];
  }
  return (c ^ -1) >>> 0;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const raw = Buffer.alloc(height * (1 + width * 4));
  for (let y = 0; y < height; y++) {
    const rowStart = y * (1 + width * 4);
    raw[rowStart] = 0;
    rgba.copy(raw, rowStart + 1, y * width * 4, (y + 1) * width * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const compressed = zlib.deflateSync(raw, { level: 6 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", compressed),
    pngChunk("IEND", Buffer.alloc(0))
  ]);
}

// Minimal 5x7 bitmap font for crisp OG image & icon rendering
const FONT_5X7 = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  G: ["01110", "10001", "10000", "10111", "10001", "10001", "01110"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["01110", "00100", "00100", "00100", "00100", "00100", "01110"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
  W: ["10001", "10001", "10001", "10101", "10101", "11011", "10001"],
  X: ["10001", "10001", "01010", "00100", "01010", "10001", "10001"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  "(": ["00010", "00100", "01000", "01000", "01000", "00100", "00010"],
  ")": ["01000", "00100", "00010", "00010", "00010", "00100", "01000"],
  ".": ["00000", "00000", "00000", "00000", "00000", "01100", "01100"],
  ",": ["00000", "00000", "00000", "00000", "01100", "01100", "10000"],
  "-": ["00000", "00000", "00000", "11111", "00000", "00000", "00000"],
  "/": ["00001", "00010", "00100", "00100", "01000", "10000", "00000"],
  " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"]
};

function fillRect(buf, w, h, x0, y0, rw, rh, [r, g, b, a = 255]) {
  for (let y = Math.max(0, y0); y < Math.min(h, y0 + rh); y++) {
    for (let x = Math.max(0, x0); x < Math.min(w, x0 + rw); x++) {
      const idx = (y * w + x) * 4;
      buf[idx] = r;
      buf[idx + 1] = g;
      buf[idx + 2] = b;
      buf[idx + 3] = a;
    }
  }
}

function drawText(buf, w, h, text, x0, y0, scale, color) {
  let cursor = x0;
  for (const ch of text.toUpperCase()) {
    const glyph = FONT_5X7[ch] || FONT_5X7[" "];
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 5; col++) {
        if (glyph[row][col] === "1") {
          fillRect(buf, w, h, cursor + col * scale, y0 + row * scale, scale, scale, color);
        }
      }
    }
    cursor += 6 * scale;
  }
}

function generateOgImage() {
  const W = 1200;
  const H = 630;
  const buf = Buffer.alloc(W * H * 4);

  // Warm off-white background #F4F2EC
  fillRect(buf, W, H, 0, 0, W, H, [244, 242, 236, 255]);
  // Subtle grid lines
  for (let x = 0; x < W; x += 48) {
    fillRect(buf, W, H, x, 0, 1, H, [225, 221, 212, 255]);
  }
  for (let y = 0; y < H; y += 48) {
    fillRect(buf, W, H, 0, y, W, 1, [225, 221, 212, 255]);
  }
  // Card surface
  fillRect(buf, W, H, 64, 64, W - 128, H - 128, [255, 255, 255, 255]);
  // Top accent bar #264BC8
  fillRect(buf, W, H, 64, 64, W - 128, 12, [38, 75, 200, 255]);

  drawText(buf, W, H, "FULL STACK DEVELOPER (MERN)", 112, 148, 4, [38, 75, 200, 255]);
  drawText(buf, W, H, "DEVENDRA MUKATI", 112, 225, 10, [22, 24, 29, 255]);
  drawText(buf, W, H, "MONGODB - EXPRESS - REACT - NODE", 112, 345, 4, [58, 64, 77, 255]);
  drawText(buf, W, H, "INDORE, INDIA", 112, 465, 4, [90, 98, 112, 255]);

  const outPath = path.join(PUBLIC_DIR, "og-image.png");
  fs.writeFileSync(outPath, encodePng(W, H, buf));
  console.log(`Generated ${outPath}`);
}

function generateAppleTouchIcon() {
  const S = 180;
  const buf = Buffer.alloc(S * S * 4);
  fillRect(buf, S, S, 0, 0, S, S, [22, 24, 29, 255]);
  fillRect(buf, S, S, 10, 10, S - 20, 8, [38, 75, 200, 255]);
  drawText(buf, S, S, "DM", 36, 56, 9, [244, 242, 236, 255]);
  const outPath = path.join(PUBLIC_DIR, "apple-touch-icon.png");
  fs.writeFileSync(outPath, encodePng(S, S, buf));
  console.log(`Generated ${outPath}`);
}

// Remove any previously generated PDF resume so resume remains view-only
const oldPdfPath = path.join(PUBLIC_DIR, siteConfig.resumeFileName);
if (fs.existsSync(oldPdfPath)) {
  fs.unlinkSync(oldPdfPath);
}
generateOgImage();
generateAppleTouchIcon();
