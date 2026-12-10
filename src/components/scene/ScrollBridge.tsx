"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { useSceneStore } from "@/components/scene/useSceneProgress";

export interface ScrollBridgeProps {
  /** DOM id of the root container wrapping all 8 homepage scenes */
  rootId?: string;
}

/**
 * Single Source of Truth Scroll Bridge:
 *   Lenis smooth scroll (High/desktop Medium only) -> GSAP ScrollTrigger -> Zustand useSceneStore.
 *
 * - Strictly disables Lenis on Low, Static, prefers-reduced-motion, and mobile touch viewports.
 * - Handles forward scroll, fast reverse scroll, anchor jumps, resize, and font-load refresh.
 * - Desktop-only throttled pointermove feeds subtle <=6 deg parallax without trapping touch scroll.
 */
export function ScrollBridge({ rootId = "homepage-scroll-root" }: ScrollBridgeProps) {
  const tier = useSceneStore((state) => state.tier);

  React.useEffect(() => {
    const rootEl = document.getElementById(rootId);
    if (!rootEl) return;

    gsap.registerPlugin(ScrollTrigger);

    // Sync initial progress immediately (important for anchor jumps & reload mid-page)
    const syncNativeProgress = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = window.scrollY / maxScroll;
      useSceneStore.getState().setProgress(ratio);
    };

    const masterTrigger = ScrollTrigger.create({
      trigger: rootEl,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        useSceneStore.getState().setProgress(self.progress);
      },
    });

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shouldUseLenis =
      (tier === "high" || tier === "medium") &&
      !isCoarsePointer &&
      !prefersReduced &&
      window.innerWidth >= 1024;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (shouldUseLenis) {
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        touchMultiplier: 1,
      });

      lenis.on("scroll", () => {
        ScrollTrigger.update();
      });

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    // Refresh ScrollTrigger on resize, orientation, hash anchor jumps, and font readiness
    const handleRefresh = () => {
      ScrollTrigger.refresh();
      syncNativeProgress();
    };

    window.addEventListener("resize", handleRefresh, { passive: true });
    window.addEventListener("orientationchange", handleRefresh, { passive: true });
    window.addEventListener("hashchange", handleRefresh, { passive: true });
    document.fonts?.ready.then(handleRefresh).catch(() => {});

    // Desktop-only subtle parallax pointer tracking (throttled to rAF; zero listeners on touch)
    let pointerRaf = 0;
    let nextX = 0;
    let nextY = 0;
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      nextX = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      nextY = -((event.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      if (pointerRaf) return;
      pointerRaf = window.requestAnimationFrame(() => {
        pointerRaf = 0;
        useSceneStore.getState().setPointer(nextX, nextY);
      });
    };

    if (!isCoarsePointer && !prefersReduced && (tier === "high" || tier === "medium")) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
    }

    syncNativeProgress();

    return () => {
      if (pointerRaf) window.cancelAnimationFrame(pointerRaf);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleRefresh);
      window.removeEventListener("orientationchange", handleRefresh);
      window.removeEventListener("hashchange", handleRefresh);
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
      }
      lenis?.destroy();
      masterTrigger.kill();
    };
  }, [rootId, tier]);

  return null;
}
