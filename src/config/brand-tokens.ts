/**
 * MADMYTH Brand Token Constants (Metadata & OG Image Rendering Only)
 *
 * Mirrors src/styles/tokens.css strictly for Next.js APIs that cannot evaluate
 * CSS custom properties at runtime (Viewport themeColor, Web App Manifest,
 * and next/og Satori ImageResponse).
 *
 * UI components MUST use Tailwind design-token classes (bg-ink-950, text-cream-50, etc.)
 * and MUST NEVER import this file.
 */
export const BRAND_META_TOKENS = {
  ink950: "#0B0B0C",
  ink900: "#121214",
  ink800: "#1A1A1D",
  line: "#2A2A2E",
  cream50: "#F3EEE4",
  cream400: "#A8A296",
  signal: "#FF5A1F",
} as const;
