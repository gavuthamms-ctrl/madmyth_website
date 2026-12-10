"use client";

import * as React from "react";
import dynamic from "next/dynamic";

import { ScenePoster } from "@/components/scene/fallbacks/ScenePoster";
import {
  collectRuntimeQualitySignals,
  REDUCE_3D_CHANGE_EVENT,
  resolveQualityCapabilities,
  type QualityCapabilities,
} from "@/components/scene/quality";
import { useSceneStore } from "@/components/scene/useSceneProgress";

const SceneCanvasClient = dynamic(() => import("@/components/scene/SceneCanvasClient"), {
  ssr: false,
  loading: () => null,
});

export interface SceneCanvasProps {
  children?: React.ReactNode;
}

/**
 * Persistent Marketing 3D Stage
 *
 * Mounted ONCE in src/app/(marketing)/layout.tsx.
 * 1. Renders the static <ScenePoster /> immediately on the server so first paint & LCP are never blocked.
 * 2. After first paint, resolves the 4-tier quality profile on the client.
 * 3. Dynamically imports and mounts WebGL ONLY on High and Medium tiers; Low & Static stay canvas-free.
 * 4. Reactively honors user "Reduce 3D", prefers-reduced-motion, and WebGL failure fallback.
 */
export function SceneCanvas({ children }: SceneCanvasProps) {
  const [capabilities, setCapabilities] = React.useState<QualityCapabilities | null>(null);
  const webglFailed = useSceneStore((state) => state.webglFailed);
  const lowFrameRateDemoted = useSceneStore((state) => state.lowFrameRateDemoted);

  const evaluateTier = React.useCallback(() => {
    const signals = collectRuntimeQualitySignals({
      webglFailed: useSceneStore.getState().webglFailed,
      lowFrameRateDemoted: useSceneStore.getState().lowFrameRateDemoted,
    });
    const next = resolveQualityCapabilities(signals);
    setCapabilities(next);
    useSceneStore.getState().setTier(next.tier, next.reason);
  }, []);

  // Defer WebGL probing & dynamic mount until after first paint
  React.useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      evaluateTier();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [evaluateTier, webglFailed, lowFrameRateDemoted]);

  // Listen to user "Reduce 3D" toggle, reduced-motion changes, and viewport resize
  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => evaluateTier();

    window.addEventListener(REDUCE_3D_CHANGE_EVENT, onChange);
    window.addEventListener("storage", onChange);
    mediaQuery.addEventListener("change", onChange);

    return () => {
      window.removeEventListener(REDUCE_3D_CHANGE_EVENT, onChange);
      window.removeEventListener("storage", onChange);
      mediaQuery.removeEventListener("change", onChange);
    };
  }, [evaluateTier]);

  return (
    <>
      <ScenePoster />
      {capabilities?.mountCanvas ? (
        <SceneCanvasClient capabilities={capabilities}>{children}</SceneCanvasClient>
      ) : null}
    </>
  );
}
