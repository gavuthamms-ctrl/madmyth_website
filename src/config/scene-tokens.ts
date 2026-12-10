/**
 * MADMYTH 3D Scene Token Mirror
 *
 * Mirrors design-system colors from src/styles/tokens.css for WebGL PBR materials
 * and lights (where CSS custom properties cannot be consumed directly by Three.js).
 * At runtime in the browser, resolveScenePalette() reads live CSS custom properties
 * first and falls back to these exact synchronized token constants.
 */

export interface ScenePalette {
  ink950: string;
  ink900: string;
  ink800: string;
  line: string;
  cream50: string;
  cream400: string;
  signal: string;
  signalHover: string;
  // Hardware PBR physical finishes (bench-lamp aesthetic)
  solderMask: string;
  brushedMetal: string;
  goldPad: string;
  siliconPackage: string;
  copperTrace: string;
  batteryWrap: string;
  warmLampLight: string;
  coolRimLight: string;
  benchGlowInner: string;
  benchGlowMid: string;
  benchGlowOuter: string;
}

export const SCENE_PALETTE_FALLBACK: Readonly<ScenePalette> = {
  ink950: "#0B0B0C",
  ink900: "#121214",
  ink800: "#1A1A1D",
  line: "#2A2A2E",
  cream50: "#F3EEE4",
  cream400: "#A8A296",
  signal: "#FF5A1F",
  signalHover: "#FF7A3D",
  solderMask: "#111215",
  brushedMetal: "#AEB3BC",
  goldPad: "#C8A45D",
  siliconPackage: "#1E2025",
  copperTrace: "#9B7B44",
  batteryWrap: "#26282E",
  warmLampLight: "#FFE7C7",
  coolRimLight: "#9CC2FF",
  benchGlowInner: "rgba(255, 231, 199, 0.08)",
  benchGlowMid: "rgba(18, 18, 20, 0.02)",
  benchGlowOuter: "rgba(11, 11, 12, 0.95)",
};

function readCssToken(styles: CSSStyleDeclaration, name: string, fallback: string): string {
  const val = styles.getPropertyValue(name).trim();
  return val.length > 0 ? val : fallback;
}

export function resolveScenePalette(): ScenePalette {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return { ...SCENE_PALETTE_FALLBACK };
  }
  const styles = window.getComputedStyle(document.documentElement);
  return {
    ...SCENE_PALETTE_FALLBACK,
    ink950: readCssToken(styles, "--mm-ink-950", SCENE_PALETTE_FALLBACK.ink950),
    ink900: readCssToken(styles, "--mm-ink-900", SCENE_PALETTE_FALLBACK.ink900),
    ink800: readCssToken(styles, "--mm-ink-800", SCENE_PALETTE_FALLBACK.ink800),
    line: readCssToken(styles, "--mm-line", SCENE_PALETTE_FALLBACK.line),
    cream50: readCssToken(styles, "--mm-cream-50", SCENE_PALETTE_FALLBACK.cream50),
    cream400: readCssToken(styles, "--mm-cream-400", SCENE_PALETTE_FALLBACK.cream400),
    signal: readCssToken(styles, "--mm-signal", SCENE_PALETTE_FALLBACK.signal),
    signalHover: readCssToken(styles, "--mm-signal-hover", SCENE_PALETTE_FALLBACK.signalHover),
  };
}
