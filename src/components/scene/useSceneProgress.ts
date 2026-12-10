"use client";

import { create } from "zustand";

import {
  clamp01,
  sampleSceneAtProgress,
  type HeroSubPartName,
  type QualityTier,
  type SceneId,
} from "@/components/scene/scene.config";

export interface SceneTelemetrySnapshot {
  tier: QualityTier;
  canvasReady: boolean;
  activeSceneId: SceneId;
  activeSceneIndex: number;
  globalProgress: number;
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
  avgFrameMs: number;
  sampleCount: number;
}

export interface SceneProgressState {
  /** Normalized scroll progress across all 8 scenes [0..1] */
  globalProgress: number;
  activeSceneIndex: number;
  activeSceneId: SceneId;
  sceneLocalProgress: number;
  /** Normalized desktop pointer [-1..1] for subtle <=6 deg parallax */
  pointerX: number;
  pointerY: number;
  /** Active runtime quality tier */
  tier: QualityTier;
  tierReason: string;
  /** True once WebGL canvas has rendered its first frame and can fade in over poster */
  canvasReady: boolean;
  /** True if WebGL init/context loss occurred */
  webglFailed: boolean;
  /** True if PerformanceMonitor demoted tier */
  lowFrameRateDemoted: boolean;
  /** True when tab is visible and canvas is in viewport */
  isActive: boolean;
  /** Incremented to deterministically re-seed Rapier physics in scenes 4 & 5 */
  physicsResetNonce: number;
  /** Incremented to apply a gentle deterministic impulse to Scene 5 settling props */
  nudgeNonce: number;
  /** Tracks which sub-parts are snapped in Scene 4 customization playground */
  snappedParts: Record<HeroSubPartName, boolean>;
  /** Monotonic invalidation token for frameloop="demand" */
  invalidateNonce: number;

  setProgress: (progress: number) => void;
  setPointer: (x: number, y: number) => void;
  setTier: (tier: QualityTier, reason: string) => void;
  setCanvasReady: (ready: boolean) => void;
  markWebglFailed: () => void;
  demoteForPerformance: () => void;
  setIsActive: (active: boolean) => void;
  triggerPhysicsReset: () => void;
  triggerPropsNudge: () => void;
  setPartSnapped: (part: HeroSubPartName, snapped: boolean) => void;
  snapAllParts: () => void;
  resetSnappedParts: () => void;
  requestFrame: () => void;
}

const INITIAL_SNAPPED: Record<HeroSubPartName, boolean> = {
  pcb: true,
  mcu: false,
  antenna: false,
  headers: true,
  sensor: false,
  battery: false,
};

export const useSceneStore = create<SceneProgressState>((set) => ({
  globalProgress: 0,
  activeSceneIndex: 0,
  activeSceneId: "reveal",
  sceneLocalProgress: 0,
  pointerX: 0,
  pointerY: 0,
  tier: "static",
  tierReason: "Awaiting client hydration.",
  canvasReady: false,
  webglFailed: false,
  lowFrameRateDemoted: false,
  isActive: true,
  physicsResetNonce: 0,
  nudgeNonce: 0,
  snappedParts: { ...INITIAL_SNAPPED },
  invalidateNonce: 0,

  setProgress: (rawProgress) => {
    const progress = clamp01(rawProgress);
    const sampled = sampleSceneAtProgress(progress);
    set((state) => {
      const nextSceneId = sampled.activeScene.id;
      const enteredPhysicsScene =
        nextSceneId !== state.activeSceneId &&
        (nextSceneId === "customization" || nextSceneId === "marketplace");

      return {
        globalProgress: progress,
        activeSceneIndex: sampled.activeSceneIndex,
        activeSceneId: nextSceneId,
        sceneLocalProgress: sampled.localProgress,
        physicsResetNonce: enteredPhysicsScene
          ? state.physicsResetNonce + 1
          : state.physicsResetNonce,
        snappedParts:
          enteredPhysicsScene && nextSceneId === "customization"
            ? { ...INITIAL_SNAPPED }
            : state.snappedParts,
        invalidateNonce: state.invalidateNonce + 1,
      };
    });
  },

  setPointer: (x, y) => {
    const clampedX = Math.max(-1, Math.min(1, x));
    const clampedY = Math.max(-1, Math.min(1, y));
    set((state) => ({
      pointerX: clampedX,
      pointerY: clampedY,
      invalidateNonce: state.invalidateNonce + 1,
    }));
  },

  setTier: (tier, reason) =>
    set((state) => ({
      tier,
      tierReason: reason,
      canvasReady: tier === "static" || tier === "low" ? false : state.canvasReady,
    })),

  setCanvasReady: (ready) => set({ canvasReady: ready }),

  markWebglFailed: () =>
    set({
      webglFailed: true,
      canvasReady: false,
      tier: "static",
      tierReason: "WebGL runtime failure triggered graceful Static fallback.",
    }),

  demoteForPerformance: () =>
    set({
      lowFrameRateDemoted: true,
      canvasReady: false,
      tier: "low",
      tierReason: "Demoted to Low tier due to sustained slow frame times.",
    }),

  setIsActive: (active) => set({ isActive: active }),

  triggerPhysicsReset: () =>
    set((state) => ({
      physicsResetNonce: state.physicsResetNonce + 1,
      snappedParts: { ...INITIAL_SNAPPED },
      invalidateNonce: state.invalidateNonce + 1,
    })),

  triggerPropsNudge: () =>
    set((state) => ({
      nudgeNonce: state.nudgeNonce + 1,
      invalidateNonce: state.invalidateNonce + 1,
    })),

  setPartSnapped: (part, snapped) =>
    set((state) => ({
      snappedParts: { ...state.snappedParts, [part]: snapped },
      invalidateNonce: state.invalidateNonce + 1,
    })),

  snapAllParts: () =>
    set((state) => ({
      snappedParts: {
        pcb: true,
        mcu: true,
        antenna: true,
        headers: true,
        sensor: true,
        battery: true,
      },
      invalidateNonce: state.invalidateNonce + 1,
    })),

  resetSnappedParts: () =>
    set((state) => ({
      snappedParts: { ...INITIAL_SNAPPED },
      invalidateNonce: state.invalidateNonce + 1,
    })),

  requestFrame: () => set((state) => ({ invalidateNonce: state.invalidateNonce + 1 })),
}));
