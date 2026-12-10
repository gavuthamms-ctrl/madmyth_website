/**
 * MADMYTH 3D Scene Configuration (Data-Driven Scene Map)
 *
 * Designers and engineers retune camera keyframes, object poses, exploded offsets,
 * physics modes, tier overrides, and poster paths here without touching engine code.
 */

export type HeroObjectId = "esp32-dev-board" | "bare-pcb" | "microchip";

/**
 * Active hero object identifier. Swappable without modifying SceneCanvas or scroll logic.
 * Artist GLB drop-in contract: must expose named nodes pcb, mcu, antenna, headers, sensor, battery.
 */
export const HERO_OBJECT: HeroObjectId = "esp32-dev-board";

export const HERO_SUB_PARTS = ["pcb", "mcu", "antenna", "headers", "sensor", "battery"] as const;

export type HeroSubPartName = (typeof HERO_SUB_PARTS)[number];

export type Vec3Tuple = readonly [number, number, number];

export type SceneId =
  | "reveal"
  | "universe"
  | "discovery"
  | "customization"
  | "marketplace"
  | "process"
  | "trust"
  | "conclusion";

export type ScenePhysicsMode = "kinematic" | "dynamic-snap" | "dynamic-settle";

export type QualityTier = "high" | "medium" | "low" | "static";

export interface CameraKeyframe {
  position: Vec3Tuple;
  target: Vec3Tuple;
  fov: number;
}

export interface ObjectPose {
  position: Vec3Tuple;
  rotation: Vec3Tuple;
  scale: number;
  /** 0 = fully assembled, 1 = fully exploded along HERO_EXPLODE_OFFSETS */
  explodeFactor: number;
  /** 0..1 intensity multiplier on the single signal-orange accent component */
  accentGlow: number;
  /** 0..1 visibility of the conclusion packaging wireframe silhouette */
  packageBoxOpacity: number;
  /** Slow idle Y rotation speed (rad/sec) when scene is active */
  idleSpinSpeed: number;
}

export interface TierSceneOverride {
  enableDynamicPhysics?: boolean;
  maxPropCount?: number;
  showCalloutLines?: boolean;
}

export interface SceneDefinition {
  index: number;
  id: SceneId;
  label: string;
  sectionAnchorId: string;
  /** Normalized scroll range across the homepage [start, end] within [0, 1] */
  scrollRange: readonly [number, number];
  physicsMode: ScenePhysicsMode;
  camera: CameraKeyframe;
  objectPose: ObjectPose;
  /** Same-origin static poster image path used for initial paint, Low, and Static tiers */
  posterPath: string;
  posterAlt: string;
  tierOverrides: Record<QualityTier, TierSceneOverride>;
}

/**
 * Hero asset descriptor.
 * PLACEHOLDER NOTICE: No artist GLB has been supplied yet, so sourceMode is "procedural-placeholder".
 * When public/models/hero-board.glb is delivered per docs/design/ASSET_REQUIREMENTS.md,
 * switch sourceMode to "glb" and point desktopGlbPath/mobileGlbPath to the same-origin GLBs.
 */
export const HERO_ASSET_CONFIG = {
  heroObject: HERO_OBJECT,
  sourceMode: "procedural-placeholder" as "procedural-placeholder" | "glb",
  desktopGlbPath: "/models/hero-board.glb",
  mobileGlbPath: "/models/hero-board-mobile.glb",
  propsGlbPath: "/models/props.glb",
  decoderBasePath: "/decoders/",
  budgets: {
    heroGlbDesktopBytes: 1_500_000,
    heroGlbMobileBytes: 800_000,
    total3dPayloadBytes: 3_000_000,
    maxTrianglesDesktop: 60_000,
    maxTrianglesMobile: 25_000,
  },
} as const;

/**
 * Deterministic exploded offsets (local units) for each named sub-part.
 * Used for both forward/reverse kinematic scrubbing and Scene 6 step-by-step reassembly.
 */
export const HERO_EXPLODE_OFFSETS: Record<HeroSubPartName, Vec3Tuple> = {
  pcb: [0, 0, 0],
  mcu: [0, 0.92, 0.08],
  antenna: [0, 0.48, -0.95],
  headers: [0, -0.35, 0],
  sensor: [0.68, 0.72, 0.36],
  battery: [0, -0.82, -0.1],
};

/**
 * Scene 6 step-by-step reassembly order (Explore -> Customize -> Quote -> Approve -> Build -> Deliver).
 */
export const PROCESS_REASSEMBLY_ORDER: readonly HeroSubPartName[] = [
  "pcb",
  "headers",
  "battery",
  "mcu",
  "antenna",
  "sensor",
] as const;

/**
 * All 8 contiguous scenes across normalized homepage scroll [0, 1].
 */
export const SCENE_CONFIGS: readonly SceneDefinition[] = [
  {
    index: 0,
    id: "reveal",
    label: "Reveal",
    sectionAnchorId: "scene-reveal",
    scrollRange: [0.0, 0.125],
    physicsMode: "kinematic",
    camera: {
      position: [0.15, 1.55, 4.75],
      target: [0.05, 0.05, 0.0],
      fov: 37,
    },
    objectPose: {
      position: [1.05, 0.0, 0.0],
      rotation: [0.3, -0.56, 0.05],
      scale: 1.0,
      explodeFactor: 0,
      accentGlow: 1.0,
      packageBoxOpacity: 0,
      idleSpinSpeed: 0.18,
    },
    posterPath: "/posters/scene-reveal.png",
    posterAlt:
      "MADMYTH custom ESP32-class development board placeholder render on a dark engineer's bench",
    tierOverrides: {
      high: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      medium: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      low: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      static: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
    },
  },
  {
    index: 1,
    id: "universe",
    label: "Engineering universe",
    sectionAnchorId: "scene-universe",
    scrollRange: [0.125, 0.25],
    physicsMode: "kinematic",
    camera: {
      position: [2.75, 2.25, 4.65],
      target: [0.2, 0.08, 0.0],
      fov: 40,
    },
    objectPose: {
      position: [0.95, 0.08, 0.0],
      rotation: [0.22, 0.72, 0.0],
      scale: 0.96,
      explodeFactor: 1.0,
      accentGlow: 0.85,
      packageBoxOpacity: 0,
      idleSpinSpeed: 0.1,
    },
    posterPath: "/posters/scene-universe.png",
    posterAlt: "Exploded view of MADMYTH development board sub-assemblies",
    tierOverrides: {
      high: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: true },
      medium: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: true },
      low: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      static: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
    },
  },
  {
    index: 2,
    id: "discovery",
    label: "Project discovery",
    sectionAnchorId: "scene-discovery",
    scrollRange: [0.25, 0.375],
    physicsMode: "kinematic",
    camera: {
      position: [-0.95, 1.55, 5.25],
      target: [0.2, 0.0, 0.0],
      fov: 38,
    },
    objectPose: {
      position: [1.45, 0.04, -0.25],
      rotation: [0.26, -0.72, 0.04],
      scale: 0.88,
      explodeFactor: 0.1,
      accentGlow: 0.75,
      packageBoxOpacity: 0,
      idleSpinSpeed: 0.12,
    },
    posterPath: "/posters/scene-discovery.png",
    posterAlt: "Assembled development board docked alongside featured MADMYTH engineering projects",
    tierOverrides: {
      high: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      medium: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      low: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      static: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
    },
  },
  {
    index: 3,
    id: "customization",
    label: "Customization",
    sectionAnchorId: "scene-customization",
    scrollRange: [0.375, 0.5],
    physicsMode: "dynamic-snap",
    camera: {
      position: [0.15, 4.1, 3.05],
      target: [0.45, -0.35, 0.0],
      fov: 38,
    },
    objectPose: {
      position: [0.85, -0.35, 0.0],
      rotation: [0.0, 0.0, 0.0],
      scale: 0.96,
      explodeFactor: 0.65,
      accentGlow: 1.0,
      packageBoxOpacity: 0,
      idleSpinSpeed: 0,
    },
    posterPath: "/posters/scene-customization.png",
    posterAlt: "Top-down custom hardware workbench showing modular snap slots",
    tierOverrides: {
      high: { enableDynamicPhysics: true, maxPropCount: 12, showCalloutLines: true },
      medium: { enableDynamicPhysics: true, maxPropCount: 6, showCalloutLines: false },
      low: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      static: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
    },
  },
  {
    index: 4,
    id: "marketplace",
    label: "Marketplace",
    sectionAnchorId: "scene-marketplace",
    scrollRange: [0.5, 0.625],
    physicsMode: "dynamic-settle",
    camera: {
      position: [-0.25, 2.05, 4.85],
      target: [0.55, -0.4, 0.0],
      fov: 37,
    },
    objectPose: {
      position: [0.85, -0.3, 0.0],
      rotation: [0.1, 0.25, 0.0],
      scale: 0.92,
      explodeFactor: 0.25,
      accentGlow: 0.8,
      packageBoxOpacity: 0,
      idleSpinSpeed: 0,
    },
    posterPath: "/posters/scene-marketplace.png",
    posterAlt: "Electronic components and modules arranged on the MADMYTH workbench",
    tierOverrides: {
      high: { enableDynamicPhysics: true, maxPropCount: 24, showCalloutLines: false },
      medium: { enableDynamicPhysics: true, maxPropCount: 10, showCalloutLines: false },
      low: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      static: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
    },
  },
  {
    index: 5,
    id: "process",
    label: "Process",
    sectionAnchorId: "scene-process",
    scrollRange: [0.625, 0.75],
    physicsMode: "kinematic",
    camera: {
      position: [2.1, 2.05, 4.65],
      target: [0.3, 0.05, 0.0],
      fov: 38,
    },
    objectPose: {
      position: [1.15, 0.05, 0.0],
      rotation: [0.24, 0.95, 0.0],
      scale: 0.96,
      explodeFactor: 0,
      accentGlow: 0.9,
      packageBoxOpacity: 0,
      idleSpinSpeed: 0.14,
    },
    posterPath: "/posters/scene-process.png",
    posterAlt: "Step-by-step reassembly of the MADMYTH engineering prototype",
    tierOverrides: {
      high: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: true },
      medium: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      low: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      static: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
    },
  },
  {
    index: 6,
    id: "trust",
    label: "Trust",
    sectionAnchorId: "scene-trust",
    scrollRange: [0.75, 0.875],
    physicsMode: "kinematic",
    camera: {
      position: [-0.3, 1.7, 4.8],
      target: [0.25, 0.0, 0.0],
      fov: 37,
    },
    objectPose: {
      position: [1.15, 0.0, 0.0],
      rotation: [0.24, -0.42, 0.0],
      scale: 0.95,
      explodeFactor: 0,
      accentGlow: 0.75,
      packageBoxOpacity: 0,
      idleSpinSpeed: 0.08,
    },
    posterPath: "/posters/scene-trust.png",
    posterAlt: "Tested MADMYTH hardware unit resting on the inspection bench",
    tierOverrides: {
      high: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: true },
      medium: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      low: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      static: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
    },
  },
  {
    index: 7,
    id: "conclusion",
    label: "Conclusion",
    sectionAnchorId: "scene-conclusion",
    scrollRange: [0.875, 1.0],
    physicsMode: "kinematic",
    camera: {
      position: [0.1, 1.85, 5.5],
      target: [0.35, 0.05, 0.0],
      fov: 36,
    },
    objectPose: {
      position: [1.2, 0.05, 0.0],
      rotation: [0.22, 0.42, 0.0],
      scale: 0.92,
      explodeFactor: 0,
      accentGlow: 1.0,
      packageBoxOpacity: 0.85,
      idleSpinSpeed: 0.1,
    },
    posterPath: "/posters/scene-conclusion.png",
    posterAlt: "Completed MADMYTH hardware framed in its dispatch box silhouette",
    tierOverrides: {
      high: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      medium: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      low: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
      static: { enableDynamicPhysics: false, maxPropCount: 0, showCalloutLines: false },
    },
  },
] as const;

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpVec3(a: Vec3Tuple, b: Vec3Tuple, t: number): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

export interface SampledSceneState {
  activeScene: SceneDefinition;
  activeSceneIndex: number;
  localProgress: number;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  cameraFov: number;
  objectPosition: [number, number, number];
  objectRotation: [number, number, number];
  objectScale: number;
  explodeFactor: number;
  accentGlow: number;
  packageBoxOpacity: number;
  idleSpinSpeed: number;
  physicsMode: ScenePhysicsMode;
}

/**
 * Deterministic mapping from normalized scroll progress [0..1] to camera + hero pose.
 * Works identically for forward scroll, fast reverse scroll, and direct anchor jumps.
 */
export function sampleSceneAtProgress(rawProgress: number): SampledSceneState {
  const progress = clamp01(rawProgress);

  let activeIndex = SCENE_CONFIGS.length - 1;
  for (let i = 0; i < SCENE_CONFIGS.length; i += 1) {
    const [start, end] = SCENE_CONFIGS[i]!.scrollRange;
    if (progress >= start && (progress < end || i === SCENE_CONFIGS.length - 1)) {
      activeIndex = i;
      break;
    }
  }

  const current = SCENE_CONFIGS[activeIndex]!;
  const next = SCENE_CONFIGS[Math.min(activeIndex + 1, SCENE_CONFIGS.length - 1)]!;
  const [start, end] = current.scrollRange;
  const span = Math.max(0.0001, end - start);
  const localProgress = clamp01((progress - start) / span);

  // Smoothstep easing for transitions between scene keyframes
  const eased = localProgress * localProgress * (3 - 2 * localProgress);

  return {
    activeScene: current,
    activeSceneIndex: activeIndex,
    localProgress,
    cameraPosition: lerpVec3(current.camera.position, next.camera.position, eased),
    cameraTarget: lerpVec3(current.camera.target, next.camera.target, eased),
    cameraFov: lerp(current.camera.fov, next.camera.fov, eased),
    objectPosition: lerpVec3(current.objectPose.position, next.objectPose.position, eased),
    objectRotation: lerpVec3(current.objectPose.rotation, next.objectPose.rotation, eased),
    objectScale: lerp(current.objectPose.scale, next.objectPose.scale, eased),
    explodeFactor: lerp(current.objectPose.explodeFactor, next.objectPose.explodeFactor, eased),
    accentGlow: lerp(current.objectPose.accentGlow, next.objectPose.accentGlow, eased),
    packageBoxOpacity: lerp(
      current.objectPose.packageBoxOpacity,
      next.objectPose.packageBoxOpacity,
      eased,
    ),
    idleSpinSpeed: lerp(current.objectPose.idleSpinSpeed, next.objectPose.idleSpinSpeed, eased),
    physicsMode: current.physicsMode,
  };
}

/**
 * Validates that any 3D/poster asset path is strictly same-origin (no external hosts or traversal).
 */
export function isSafeSameOriginAssetPath(assetPath: string): boolean {
  if (!assetPath.startsWith("/")) return false;
  if (assetPath.startsWith("//")) return false;
  if (assetPath.includes("..")) return false;
  if (/^[a-z]+:/i.test(assetPath)) return false;
  return true;
}

/**
 * Validates scene configuration integrity (used in Vitest).
 */
export function validateSceneConfigs(configs: readonly SceneDefinition[] = SCENE_CONFIGS): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  if (configs.length !== 8) {
    errors.push(`Expected 8 scenes, received ${configs.length}.`);
  }

  const seenIds = new Set<string>();
  const seenAnchors = new Set<string>();
  let previousEnd = 0;

  for (let i = 0; i < configs.length; i += 1) {
    const scene = configs[i]!;
    if (scene.index !== i) {
      errors.push(`Scene ${scene.id} index mismatch: expected ${i}, got ${scene.index}.`);
    }
    if (seenIds.has(scene.id)) {
      errors.push(`Duplicate scene id: ${scene.id}.`);
    }
    seenIds.add(scene.id);

    if (seenAnchors.has(scene.sectionAnchorId)) {
      errors.push(`Duplicate sectionAnchorId: ${scene.sectionAnchorId}.`);
    }
    seenAnchors.add(scene.sectionAnchorId);

    const [start, end] = scene.scrollRange;
    if (Math.abs(start - previousEnd) > 1e-6) {
      errors.push(
        `Scene ${scene.id} range [${start}, ${end}] is not contiguous with previous end ${previousEnd}.`,
      );
    }
    if (end <= start) {
      errors.push(`Scene ${scene.id} end (${end}) must be greater than start (${start}).`);
    }
    previousEnd = end;

    if (!isSafeSameOriginAssetPath(scene.posterPath)) {
      errors.push(
        `Scene ${scene.id} posterPath is not a safe same-origin path: ${scene.posterPath}`,
      );
    }

    for (const tier of ["high", "medium", "low", "static"] as const) {
      if (!scene.tierOverrides[tier]) {
        errors.push(`Scene ${scene.id} missing tierOverrides.${tier}.`);
      }
    }
    if (scene.tierOverrides.low.enableDynamicPhysics) {
      errors.push(`Scene ${scene.id} cannot enable dynamic physics on low tier.`);
    }
    if (scene.tierOverrides.static.enableDynamicPhysics) {
      errors.push(`Scene ${scene.id} cannot enable dynamic physics on static tier.`);
    }
  }

  if (Math.abs(previousEnd - 1.0) > 1e-6) {
    errors.push(`Scene scroll ranges must terminate at 1.0, ended at ${previousEnd}.`);
  }

  return { valid: errors.length === 0, errors };
}
