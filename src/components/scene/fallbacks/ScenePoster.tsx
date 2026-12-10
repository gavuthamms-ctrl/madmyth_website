"use client";

import * as React from "react";
import Image from "next/image";

import { SCENE_CONFIGS } from "@/components/scene/scene.config";
import { useSceneStore } from "@/components/scene/useSceneProgress";
import { cn } from "@/lib/utils";

export interface ScenePosterProps {
  className?: string;
}

/**
 * Instant-paint static scene poster rendered on the server before any 3D JS loads.
 * - Serves as the immediate LCP visual in Hero before WebGL hydrates.
 * - Remains the active visual in Low tier, Static tier, prefers-reduced-motion,
 *   Save-Data, user "Reduce 3D", or WebGL failure.
 */
export function ScenePoster({ className }: ScenePosterProps) {
  const activeSceneIndex = useSceneStore((state) => state.activeSceneIndex);
  const canvasReady = useSceneStore((state) => state.canvasReady);
  const tier = useSceneStore((state) => state.tier);

  const activeScene = SCENE_CONFIGS[activeSceneIndex] ?? SCENE_CONFIGS[0]!;
  const isCanvasCovering = canvasReady && (tier === "high" || tier === "medium");

  return (
    <div
      aria-hidden="true"
      data-scene-poster="true"
      data-scene-tier={tier}
      className={cn(
        "z-base pointer-events-none fixed inset-0 overflow-hidden bg-ink-950 transition-opacity duration-slow ease-mm-out",
        isCanvasCovering ? "opacity-0" : "opacity-100",
        className,
      )}
    >
      <Image
        src={activeScene.posterPath}
        alt=""
        width={1600}
        height={900}
        priority
        unoptimized={activeScene.posterPath.endsWith(".svg")}
        className="h-full w-full object-cover object-center select-none"
      />
      <div className="mm-scene-vignette absolute inset-0" />
    </div>
  );
}
