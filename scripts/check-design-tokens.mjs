/**
 * CI Design-Token Enforcement Guard
 * Scans src/components and src/app (excluding Next.js metadata/OG Satori renderers)
 * and fails if banned styling patterns appear outside src/styles/tokens.css.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const TARGET_DIRS = ["src/components", "src/app"];
const EXCLUDED_FILES = new Set([
  "src/app/globals.css",
  "src/app/icon.tsx",
  "src/app/apple-icon.tsx",
  "src/app/opengraph-image.tsx",
  "src/app/manifest.ts",
]);

const RULES = [
  { name: "hex-colour", regex: /#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/ },
  { name: "rgb-hsl-colour", regex: /\b(?:rgb|rgba|hsl|hsla)\s*\(/i },
  { name: "drop-shadow", regex: /\bshadow-(?!none\b)[a-z0-9-[\]]+/i },
  { name: "backdrop-or-blur", regex: /\b(?:backdrop-blur|blur)-(?!none\b)[a-z0-9-[\]]+/i },
  { name: "gradient", regex: /\b(?:bg-gradient-|bg-linear-)/i },
  { name: "arbitrary-tracking", regex: /\btracking-\[[^\]]+\]/ },
  { name: "arbitrary-radius", regex: /\brounded-\[[^\]]+\]/ },
  { name: "arbitrary-font", regex: /\bfont-\[[^\]]+\]/ },
];

function walk(dir) {
  const files = [];
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (/\.(ts|tsx|css)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const violations = [];

for (const relDir of TARGET_DIRS) {
  for (const file of walk(path.join(ROOT, relDir))) {
    const rel = path.relative(ROOT, file).replace(/\\/g, "/");
    if (EXCLUDED_FILES.has(rel)) continue;
    const lines = fs.readFileSync(file, "utf8").split("\n");
    lines.forEach((line, idx) => {
      for (const rule of RULES) {
        if (rule.regex.test(line)) {
          violations.push(`${rel}:${idx + 1} [${rule.name}] ${line.trim()}`);
        }
      }
    });
  }
}

if (violations.length > 0) {
  console.error("Design token enforcement failed:\n" + violations.join("\n"));
  process.exit(1);
}

console.log("Design token enforcement passed: 0 violations across src/components and src/app.");
