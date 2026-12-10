/**
 * Programmatic WCAG 2.1 Contrast Ratio Audit for MADMYTH Design Tokens.
 * Reads values directly from src/styles/tokens.css so numbers cannot drift.
 */
import fs from "node:fs";
import path from "node:path";

const tokensCss = fs.readFileSync(path.resolve(process.cwd(), "src/styles/tokens.css"), "utf8");

function readHexToken(varName) {
  const regex = new RegExp(`${varName}\\s*:\\s*(#[0-9a-fA-F]{6})`);
  const match = tokensCss.match(regex);
  if (!match) {
    throw new Error(`Missing hex token ${varName} in src/styles/tokens.css`);
  }
  return match[1].toUpperCase();
}

function relativeLuminance(hex) {
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)
    .map((channel) => parseInt(channel, 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fgHex, bgHex) {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  return Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2));
}

const t = {
  ink950: readHexToken("--mm-ink-950"),
  ink900: readHexToken("--mm-ink-900"),
  ink800: readHexToken("--mm-ink-800"),
  line: readHexToken("--mm-line"),
  cream50: readHexToken("--mm-cream-50"),
  cream400: readHexToken("--mm-cream-400"),
  signal: readHexToken("--mm-signal"),
  signalHover: readHexToken("--mm-signal-hover"),
  success: readHexToken("--mm-success"),
  warning: readHexToken("--mm-warning"),
  danger: readHexToken("--mm-danger"),
  info: readHexToken("--mm-info"),
  creamSurface: readHexToken("--mm-cream-surface"),
  creamElevated: readHexToken("--mm-cream-elevated"),
  inkMutedOnCream: readHexToken("--mm-ink-muted-on-cream"),
  signalOnCream: readHexToken("--mm-signal-on-cream"),
  successOnCream: readHexToken("--mm-success-on-cream"),
  warningOnCream: readHexToken("--mm-warning-on-cream"),
  dangerOnCream: readHexToken("--mm-danger-on-cream"),
  infoOnCream: readHexToken("--mm-info-on-cream"),
};

function alphaBlend(fgHex, alpha, bgHex) {
  const fg = fgHex
    .slice(1)
    .match(/../g)
    .map((c) => parseInt(c, 16));
  const bg = bgHex
    .slice(1)
    .match(/../g)
    .map((c) => parseInt(c, 16));
  const blended = fg.map((channel, i) => Math.round(channel * alpha + bg[i] * (1 - alpha)));
  return `#${blended
    .map((c) => c.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase()}`;
}

const checks = [
  // Dark surfaces
  ["cream-50", t.cream50, "ink-950", t.ink950, 4.5],
  ["cream-400", t.cream400, "ink-950", t.ink950, 4.5],
  ["signal", t.signal, "ink-950", t.ink950, 4.5],
  ["signal-hover", t.signalHover, "ink-950", t.ink950, 4.5],
  ["success", t.success, "ink-950", t.ink950, 4.5],
  ["warning", t.warning, "ink-950", t.ink950, 4.5],
  ["danger", t.danger, "ink-950", t.ink950, 4.5],
  ["info", t.info, "ink-950", t.ink950, 4.5],

  ["cream-50", t.cream50, "ink-900", t.ink900, 4.5],
  ["cream-400", t.cream400, "ink-900", t.ink900, 4.5],
  ["signal", t.signal, "ink-900", t.ink900, 4.5],
  ["success", t.success, "ink-900", t.ink900, 4.5],
  ["warning", t.warning, "ink-900", t.ink900, 4.5],
  ["danger", t.danger, "ink-900", t.ink900, 4.5],
  ["info", t.info, "ink-900", t.ink900, 4.5],

  ["cream-50", t.cream50, "ink-800", t.ink800, 4.5],
  ["cream-400", t.cream400, "ink-800", t.ink800, 4.5],
  ["signal", t.signal, "ink-800", t.ink800, 4.5],
  ["success", t.success, "ink-800", t.ink800, 4.5],
  ["warning", t.warning, "ink-800", t.ink800, 4.5],
  ["danger", t.danger, "ink-800", t.ink800, 4.5],
  ["info", t.info, "ink-800", t.ink800, 4.5],

  // Primary CTA buttons
  ["ink-950", t.ink950, "signal", t.signal, 4.5],
  ["ink-950", t.ink950, "signal-hover", t.signalHover, 4.5],

  // Scoped LightSection cream surfaces
  ["ink-950", t.ink950, "cream-surface", t.creamSurface, 4.5],
  ["ink-muted-on-cream", t.inkMutedOnCream, "cream-surface", t.creamSurface, 4.5],
  ["signal-on-cream", t.signalOnCream, "cream-surface", t.creamSurface, 4.5],
  ["success-on-cream", t.successOnCream, "cream-surface", t.creamSurface, 4.5],
  ["warning-on-cream", t.warningOnCream, "cream-surface", t.creamSurface, 4.5],
  ["danger-on-cream", t.dangerOnCream, "cream-surface", t.creamSurface, 4.5],
  ["info-on-cream", t.infoOnCream, "cream-surface", t.creamSurface, 4.5],

  ["ink-950", t.ink950, "cream-elevated", t.creamElevated, 4.5],
  ["ink-muted-on-cream", t.inkMutedOnCream, "cream-elevated", t.creamElevated, 4.5],
  ["signal-on-cream", t.signalOnCream, "cream-elevated", t.creamElevated, 4.5],
  ["success-on-cream", t.successOnCream, "cream-elevated", t.creamElevated, 4.5],
  ["warning-on-cream", t.warningOnCream, "cream-elevated", t.creamElevated, 4.5],
  ["danger-on-cream", t.dangerOnCream, "cream-elevated", t.creamElevated, 4.5],
  ["info-on-cream", t.infoOnCream, "cream-elevated", t.creamElevated, 4.5],

  // Composited StatusChip fills on cream-elevated cards (8% alpha tint)
  [
    "signal-on-cream",
    t.signalOnCream,
    "chip-signal-light",
    alphaBlend(t.signalOnCream, 0.08, t.creamElevated),
    4.5,
  ],
  [
    "success-on-cream",
    t.successOnCream,
    "chip-success-light",
    alphaBlend(t.successOnCream, 0.08, t.creamElevated),
    4.5,
  ],
  [
    "warning-on-cream",
    t.warningOnCream,
    "chip-warning-light",
    alphaBlend(t.warningOnCream, 0.08, t.creamElevated),
    4.5,
  ],
  [
    "danger-on-cream",
    t.dangerOnCream,
    "chip-danger-light",
    alphaBlend(t.dangerOnCream, 0.08, t.creamElevated),
    4.5,
  ],
  [
    "info-on-cream",
    t.infoOnCream,
    "chip-info-light",
    alphaBlend(t.infoOnCream, 0.08, t.creamElevated),
    4.5,
  ],
];

let failed = 0;
for (const [fgName, fgHex, bgName, bgHex, minRatio] of checks) {
  const ratio = contrastRatio(fgHex, bgHex);
  const pass = ratio >= minRatio;
  if (!pass) failed += 1;
  const level = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "AA-Large" : "FAIL";
  console.log(
    `${pass ? "PASS" : "FAIL"} | ${fgName.padEnd(18)} (${fgHex}) on ${bgName.padEnd(14)} (${bgHex}) = ${ratio.toFixed(2)}:1 [${level}]`,
  );
}

console.log(
  `\nAudited ${checks.length} token pairs: ${checks.length - failed} passed, ${failed} failed.`,
);
if (failed > 0) {
  process.exit(1);
}
