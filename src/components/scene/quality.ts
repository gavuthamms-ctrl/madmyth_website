/**
 * Runtime 3D Quality Tier Detection & User "Reduce 3D" Preference
 *
 * Tiers:
 * - high: Capable desktop GPU, DPR cap 1.75, soft shadows, HDRI reflections, <=40 dynamic bodies
 * - medium: Laptops/tablets/most phones (and software WebGL verification), DPR cap 1.25 (1.0 on SW GL),
 *           baked shadows only, <=12 dynamic bodies
 * - low: Weak device / battery saver / sustained slow frames -> poster/image sequence, no physics
 * - static: No WebGL, init failure, prefers-reduced-motion, Save-Data, or user "Reduce 3D" -> NO canvas
 */

import type { QualityTier } from "@/components/scene/scene.config";
import {
  REDUCE_3D_CHANGE_EVENT,
  REDUCE_3D_STORAGE_KEY,
  readReduce3dPreference,
  writeReduce3dPreference,
} from "@/lib/scene-preferences";

export {
  REDUCE_3D_CHANGE_EVENT,
  REDUCE_3D_STORAGE_KEY,
  readReduce3dPreference,
  writeReduce3dPreference,
};

export interface QualitySignals {
  webglSupported: boolean;
  webglFailed: boolean;
  prefersReducedMotion: boolean;
  saveData: boolean;
  userReduce3d: boolean;
  isSoftwareGl: boolean;
  isMobileViewport: boolean;
  hardwareConcurrency: number;
  deviceMemoryGb: number | null;
  lowFrameRateDemoted?: boolean;
  forceStatic?: boolean;
}

export interface QualityCapabilities {
  tier: QualityTier;
  reason: string;
  mountCanvas: boolean;
  enablePhysics: boolean;
  enableSoftShadows: boolean;
  enableHdriReflections: boolean;
  enableLenis: boolean;
  dprCap: number;
  maxDynamicBodies: number;
  antialias: boolean;
  isSoftwareGl: boolean;
}

/**
 * Pure deterministic quality tier resolver (unit-tested in Vitest).
 */
export function resolveQualityCapabilities(signals: QualitySignals): QualityCapabilities {
  if (signals.forceStatic) {
    return staticCapabilities("Static tier forced via query/test override.", signals.isSoftwareGl);
  }
  if (signals.userReduce3d) {
    return staticCapabilities("User enabled Reduce 3D preference.", signals.isSoftwareGl);
  }
  if (signals.prefersReducedMotion) {
    return staticCapabilities("OS/browser prefers-reduced-motion is active.", signals.isSoftwareGl);
  }
  if (signals.saveData) {
    return staticCapabilities("Browser Save-Data mode is active.", signals.isSoftwareGl);
  }
  if (!signals.webglSupported || signals.webglFailed) {
    return staticCapabilities(
      signals.webglFailed
        ? "WebGL runtime failure triggered graceful Static fallback."
        : "WebGL2/WebGL context unavailable.",
      signals.isSoftwareGl,
    );
  }

  const veryLowHardware =
    signals.hardwareConcurrency > 0 &&
    signals.hardwareConcurrency <= 2 &&
    signals.deviceMemoryGb !== null &&
    signals.deviceMemoryGb <= 2;

  if (signals.lowFrameRateDemoted || veryLowHardware) {
    return {
      tier: "low",
      reason: signals.lowFrameRateDemoted
        ? "Demoted to Low tier due to sustained slow frame times."
        : "Constrained device hardware detected.",
      mountCanvas: false,
      enablePhysics: false,
      enableSoftShadows: false,
      enableHdriReflections: false,
      enableLenis: false,
      dprCap: 1,
      maxDynamicBodies: 0,
      antialias: false,
      isSoftwareGl: signals.isSoftwareGl,
    };
  }

  // Software WebGL (SwiftShader/llvmpipe) renders the real 3D scene on Medium cost budget
  // (DPR 1.0, no antialias, baked shadows) so headless verification sees GPU-equivalent geometry.
  if (
    signals.isSoftwareGl ||
    signals.isMobileViewport ||
    (signals.hardwareConcurrency > 0 && signals.hardwareConcurrency <= 4) ||
    (signals.deviceMemoryGb !== null && signals.deviceMemoryGb <= 4)
  ) {
    return {
      tier: "medium",
      reason: signals.isSoftwareGl
        ? "Software WebGL renderer detected; capped rendering cost on Medium tier."
        : "Mobile or mid-tier device detected.",
      mountCanvas: true,
      enablePhysics: true,
      enableSoftShadows: false,
      enableHdriReflections: true,
      enableLenis: !signals.isMobileViewport,
      dprCap: signals.isSoftwareGl ? 1.0 : 1.25,
      maxDynamicBodies: 12,
      antialias: !signals.isSoftwareGl,
      isSoftwareGl: signals.isSoftwareGl,
    };
  }

  return {
    tier: "high",
    reason: "Capable desktop GPU detected.",
    mountCanvas: true,
    enablePhysics: true,
    enableSoftShadows: true,
    enableHdriReflections: true,
    enableLenis: true,
    dprCap: 1.75,
    maxDynamicBodies: 40,
    antialias: true,
    isSoftwareGl: false,
  };
}

function staticCapabilities(reason: string, isSoftwareGl: boolean): QualityCapabilities {
  return {
    tier: "static",
    reason,
    mountCanvas: false,
    enablePhysics: false,
    enableSoftShadows: false,
    enableHdriReflections: false,
    enableLenis: false,
    dprCap: 1,
    maxDynamicBodies: 0,
    antialias: false,
    isSoftwareGl,
  };
}

/**
 * Probes WebGL support and detects software WebGL via renderer string (never user-agent).
 */
export function probeWebGlContext(): {
  supported: boolean;
  isSoftwareGl: boolean;
  renderer: string;
} {
  if (typeof document === "undefined") {
    return { supported: false, isSoftwareGl: false, renderer: "ssr" };
  }

  try {
    const canvas = document.createElement("canvas");
    const gl =
      (canvas.getContext("webgl2") as WebGL2RenderingContext | null) ??
      (canvas.getContext("webgl") as WebGLRenderingContext | null);
    if (!gl) {
      return { supported: false, isSoftwareGl: false, renderer: "unavailable" };
    }
    const debugExt = gl.getExtension("WEBGL_debug_renderer_info");
    const param = debugExt ? debugExt.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const renderer = String(gl.getParameter(param) ?? "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();

    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(renderer);
    return { supported: true, isSoftwareGl, renderer };
  } catch {
    return { supported: false, isSoftwareGl: false, renderer: "error" };
  }
}

interface NavigatorWithDeviceHints extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
}

export function collectRuntimeQualitySignals(options?: {
  webglFailed?: boolean;
  lowFrameRateDemoted?: boolean;
}): QualitySignals {
  if (typeof window === "undefined") {
    return {
      webglSupported: false,
      webglFailed: false,
      prefersReducedMotion: true,
      saveData: false,
      userReduce3d: false,
      isSoftwareGl: false,
      isMobileViewport: false,
      hardwareConcurrency: 4,
      deviceMemoryGb: null,
    };
  }

  const nav = window.navigator as NavigatorWithDeviceHints;
  const params = new URLSearchParams(window.location.search);
  const forceStatic = params.get("static3d") === "1";
  const forceFail = params.get("forceWebglFail") === "1";

  const probe = forceFail
    ? { supported: false, isSoftwareGl: false, renderer: "forced-failure" }
    : probeWebGlContext();

  return {
    webglSupported: probe.supported,
    webglFailed: Boolean(options?.webglFailed || forceFail),
    prefersReducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    saveData: Boolean(nav.connection?.saveData),
    userReduce3d: readReduce3dPreference(),
    isSoftwareGl: probe.isSoftwareGl,
    isMobileViewport: window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches,
    hardwareConcurrency: typeof nav.hardwareConcurrency === "number" ? nav.hardwareConcurrency : 4,
    deviceMemoryGb: typeof nav.deviceMemory === "number" ? nav.deviceMemory : null,
    lowFrameRateDemoted: Boolean(options?.lowFrameRateDemoted),
    forceStatic,
  };
}
