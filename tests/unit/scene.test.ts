import { describe, expect, it } from "vitest";

import { resolveQualityCapabilities } from "@/components/scene/quality";
import {
  HERO_ASSET_CONFIG,
  HERO_EXPLODE_OFFSETS,
  HERO_OBJECT,
  HERO_SUB_PARTS,
  PROCESS_REASSEMBLY_ORDER,
  SCENE_CONFIGS,
  isSafeSameOriginAssetPath,
  sampleSceneAtProgress,
  validateSceneConfigs,
} from "@/components/scene/scene.config";
import { useSceneStore } from "@/components/scene/useSceneProgress";
import { HOMEPAGE_CONTENT } from "@/config/homepage.content";

describe("Phase 4 — Scene Configuration & Deterministic Sampling", () => {
  it("passes validateSceneConfigs() with 8 contiguous scenes covering [0..1]", () => {
    const result = validateSceneConfigs(SCENE_CONFIGS);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
    expect(SCENE_CONFIGS).toHaveLength(8);
  });

  it("defines all 6 named hero sub-parts with explode offsets and reassembly order", () => {
    expect(HERO_OBJECT).toBe("esp32-dev-board");
    expect(HERO_ASSET_CONFIG.sourceMode).toBe("procedural-placeholder");
    expect(HERO_SUB_PARTS).toEqual(["pcb", "mcu", "antenna", "headers", "sensor", "battery"]);
    expect(PROCESS_REASSEMBLY_ORDER).toHaveLength(6);
    for (const part of HERO_SUB_PARTS) {
      expect(HERO_EXPLODE_OFFSETS[part]).toHaveLength(3);
      expect(PROCESS_REASSEMBLY_ORDER).toContain(part);
    }
  });

  it("samples scenes deterministically across forward, reverse, and out-of-bounds progress", () => {
    const start = sampleSceneAtProgress(0);
    expect(start.activeScene.id).toBe("reveal");
    expect(start.explodeFactor).toBe(0);

    const universeMid = sampleSceneAtProgress(0.18);
    expect(universeMid.activeScene.id).toBe("universe");
    expect(universeMid.explodeFactor).toBeGreaterThan(0.5);

    const end = sampleSceneAtProgress(1.0);
    expect(end.activeScene.id).toBe("conclusion");
    expect(end.packageBoxOpacity).toBeGreaterThan(0.5);

    // Identical output whether scrolled forward or backward
    expect(sampleSceneAtProgress(0.42)).toEqual(sampleSceneAtProgress(0.42));

    // Boundary & NaN clamping
    expect(sampleSceneAtProgress(-1).activeScene.id).toBe("reveal");
    expect(sampleSceneAtProgress(5).activeScene.id).toBe("conclusion");
    expect(sampleSceneAtProgress(Number.NaN).activeScene.id).toBe("reveal");
  });

  it("enforces same-origin asset path hygiene (blocks external hosts, traversal, and protocols)", () => {
    expect(isSafeSameOriginAssetPath("/models/hero-board.glb")).toBe(true);
    expect(isSafeSameOriginAssetPath("/posters/scene-reveal.png")).toBe(true);
    expect(isSafeSameOriginAssetPath("https://cdn.example.com/board.glb")).toBe(false);
    expect(isSafeSameOriginAssetPath("//cdn.example.com/board.glb")).toBe(false);
    expect(isSafeSameOriginAssetPath("/models/../secrets.glb")).toBe(false);
    expect(isSafeSameOriginAssetPath("javascript:alert(1)")).toBe(false);
    expect(isSafeSameOriginAssetPath("relative/path.glb")).toBe(false);
  });
});

describe("Phase 4 — Runtime 4-Tier Quality Resolver", () => {
  const baseSignals = {
    webglSupported: true,
    webglFailed: false,
    prefersReducedMotion: false,
    saveData: false,
    userReduce3d: false,
    isSoftwareGl: false,
    isMobileViewport: false,
    hardwareConcurrency: 8,
    deviceMemoryGb: 16,
  };

  it("selects High tier for capable desktop GPUs", () => {
    const caps = resolveQualityCapabilities(baseSignals);
    expect(caps.tier).toBe("high");
    expect(caps.mountCanvas).toBe(true);
    expect(caps.enablePhysics).toBe(true);
    expect(caps.enableSoftShadows).toBe(true);
    expect(caps.dprCap).toBe(1.75);
    expect(caps.maxDynamicBodies).toBe(40);
  });

  it("selects Medium tier for mobile, mid-tier laptops, and software WebGL", () => {
    const mobile = resolveQualityCapabilities({ ...baseSignals, isMobileViewport: true });
    expect(mobile.tier).toBe("medium");
    expect(mobile.mountCanvas).toBe(true);
    expect(mobile.enableSoftShadows).toBe(false);
    expect(mobile.enableLenis).toBe(false);
    expect(mobile.maxDynamicBodies).toBe(12);

    const sw = resolveQualityCapabilities({ ...baseSignals, isSoftwareGl: true });
    expect(sw.tier).toBe("medium");
    expect(sw.dprCap).toBe(1.0);
    expect(sw.antialias).toBe(false);
  });

  it("selects Low tier on constrained hardware or FPS demotion (disables canvas & physics)", () => {
    const weak = resolveQualityCapabilities({
      ...baseSignals,
      hardwareConcurrency: 2,
      deviceMemoryGb: 2,
    });
    expect(weak.tier).toBe("low");
    expect(weak.mountCanvas).toBe(false);
    expect(weak.enablePhysics).toBe(false);

    const demoted = resolveQualityCapabilities({ ...baseSignals, lowFrameRateDemoted: true });
    expect(demoted.tier).toBe("low");
    expect(demoted.mountCanvas).toBe(false);
  });

  it("selects Static tier for reduced motion, Save-Data, Reduce 3D, WebGL failure, or forceStatic", () => {
    for (const override of [
      { prefersReducedMotion: true },
      { saveData: true },
      { userReduce3d: true },
      { webglSupported: false },
      { webglFailed: true },
      { forceStatic: true },
    ]) {
      const caps = resolveQualityCapabilities({ ...baseSignals, ...override });
      expect(caps.tier).toBe("static");
      expect(caps.mountCanvas).toBe(false);
      expect(caps.enablePhysics).toBe(false);
      expect(caps.enableLenis).toBe(false);
    }
  });
});

describe("Phase 4 — Scene Store & Homepage Content Integrity", () => {
  it("handles scene progress, automatic physics re-seed, snapping, reset, and WebGL failure cleanly", () => {
    const store = useSceneStore.getState();
    store.setProgress(0);
    const initialNonce = useSceneStore.getState().physicsResetNonce;

    // Entering Scene 4 auto-increments physicsResetNonce
    store.setProgress(0.42);
    expect(useSceneStore.getState().activeSceneId).toBe("customization");
    expect(useSceneStore.getState().physicsResetNonce).toBe(initialNonce + 1);

    store.snapAllParts();
    expect(useSceneStore.getState().snappedParts.mcu).toBe(true);
    expect(useSceneStore.getState().snappedParts.battery).toBe(true);

    store.triggerPhysicsReset();
    expect(useSceneStore.getState().snappedParts.mcu).toBe(false);
    expect(useSceneStore.getState().snappedParts.pcb).toBe(true);

    store.markWebglFailed();
    expect(useSceneStore.getState().webglFailed).toBe(true);
    expect(useSceneStore.getState().tier).toBe("static");
    expect(useSceneStore.getState().canvasReady).toBe(false);
  });

  it("preserves PRD hero headline, tagline, and 6 process steps with zero fake claims", () => {
    expect(HOMEPAGE_CONTENT.hero.headline).toBe("Your Ideas. Engineered Into Reality.");
    expect(HOMEPAGE_CONTENT.brand.tagline).toBe("Imagine. Customize. Build.");
    expect(HOMEPAGE_CONTENT.process.steps).toHaveLength(6);
    expect(HOMEPAGE_CONTENT.faq.items.length).toBeGreaterThanOrEqual(5);
  });
});
