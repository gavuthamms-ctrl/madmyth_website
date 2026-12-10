"use client";

import * as React from "react";
import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { SceneEnvironment } from "@/components/scene/Environment";
import { HeroObject } from "@/components/scene/HeroObject";
import type { QualityCapabilities } from "@/components/scene/quality";
import { sampleSceneAtProgress } from "@/components/scene/scene.config";
import { useSceneStore, type SceneTelemetrySnapshot } from "@/components/scene/useSceneProgress";

declare global {
  interface Window {
    __MADMYTH_SCENE_DEBUG__?: () => SceneTelemetrySnapshot;
  }
}

interface SceneErrorBoundaryProps {
  onError: () => void;
  children: React.ReactNode;
}

interface SceneErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends React.Component<SceneErrorBoundaryProps, SceneErrorBoundaryState> {
  state: SceneErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const _camPos = new THREE.Vector3();
const _camTarget = new THREE.Vector3();

/**
 * Coordinates frameloop="demand" invalidation, camera interpolation, first-frame readiness,
 * WebGL context-loss handling, and read-only renderer.info telemetry for leak checks.
 */
function SceneDirector({ capabilities }: { capabilities: QualityCapabilities }) {
  const getThree = useThree((state) => state.get);
  const markReadyRef = React.useRef(false);
  const frameStatsRef = React.useRef({ totalMs: 0, count: 0 });
  const lastInvalidatedRef = React.useRef(-1);

  // Trigger render whenever store invalidates (scroll, pointer, physics reset)
  React.useEffect(() => {
    const { invalidate } = getThree();
    const unsubscribe = useSceneStore.subscribe((state) => {
      if (state.isActive && state.invalidateNonce !== lastInvalidatedRef.current) {
        lastInvalidatedRef.current = state.invalidateNonce;
        invalidate();
      }
    });
    invalidate();
    return unsubscribe;
  }, [getThree]);

  // Pause rendering when browser tab is hidden
  React.useEffect(() => {
    const { invalidate } = getThree();
    const onVisibility = () => {
      const visible = document.visibilityState === "visible";
      useSceneStore.getState().setIsActive(visible);
      if (visible) invalidate();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [getThree]);

  // Graceful degradation on WebGL context loss
  React.useEffect(() => {
    const { gl } = getThree();
    const domElement = gl.domElement;
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      useSceneStore.getState().markWebglFailed();
    };
    domElement.addEventListener("webglcontextlost", handleContextLost, false);
    return () => {
      domElement.removeEventListener("webglcontextlost", handleContextLost, false);
    };
  }, [getThree]);

  // Expose read-only renderer.info telemetry for automated verification & leak checks
  React.useEffect(() => {
    const { gl } = getThree();
    window.__MADMYTH_SCENE_DEBUG__ = (): SceneTelemetrySnapshot => {
      const store = useSceneStore.getState();
      const stats = frameStatsRef.current;
      return {
        tier: store.tier,
        canvasReady: store.canvasReady,
        activeSceneId: store.activeSceneId,
        activeSceneIndex: store.activeSceneIndex,
        globalProgress: store.globalProgress,
        drawCalls: gl.info.render.calls,
        triangles: gl.info.render.triangles,
        geometries: gl.info.memory.geometries,
        textures: gl.info.memory.textures,
        avgFrameMs: stats.count > 0 ? Number((stats.totalMs / stats.count).toFixed(2)) : 0,
        sampleCount: stats.count,
      };
    };
    return () => {
      delete window.__MADMYTH_SCENE_DEBUG__;
    };
  }, [getThree]);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.1);
    frameStatsRef.current.totalMs += clampedDelta * 1000;
    frameStatsRef.current.count += 1;

    const store = useSceneStore.getState();
    const sampled = sampleSceneAtProgress(store.globalProgress);
    const activeCamera = state.camera;

    _camPos.set(
      sampled.cameraPosition[0] + store.pointerX * 0.18,
      sampled.cameraPosition[1] + store.pointerY * 0.12,
      sampled.cameraPosition[2],
    );
    _camTarget.set(sampled.cameraTarget[0], sampled.cameraTarget[1], sampled.cameraTarget[2]);

    const dampFactor = capabilities.isSoftwareGl ? 1 : 1 - Math.exp(-6.5 * clampedDelta);
    activeCamera.position.lerp(_camPos, dampFactor);
    activeCamera.lookAt(_camTarget);

    let fovMoving = false;
    if (
      activeCamera instanceof THREE.PerspectiveCamera &&
      Math.abs(activeCamera.fov - sampled.cameraFov) > 0.05
    ) {
      activeCamera.fov = THREE.MathUtils.lerp(activeCamera.fov, sampled.cameraFov, dampFactor);
      activeCamera.updateProjectionMatrix();
      fovMoving = true;
    }

    if (
      !capabilities.isSoftwareGl &&
      store.isActive &&
      (fovMoving || activeCamera.position.distanceToSquared(_camPos) > 0.00005)
    ) {
      state.invalidate();
    }

    if (!markReadyRef.current) {
      markReadyRef.current = true;
      useSceneStore.getState().setCanvasReady(true);
    }
  });

  return null;
}

const LazyWorkbenchPhysics = React.lazy(
  () => import("@/components/scene/physics/WorkbenchPhysics"),
);

export interface SceneCanvasClientProps {
  capabilities: QualityCapabilities;
  children?: React.ReactNode;
}

export default function SceneCanvasClient({ capabilities, children }: SceneCanvasClientProps) {
  const [dprOverride, setDprOverride] = React.useState<number | null>(null);
  const [physicsFailed, setPhysicsFailed] = React.useState(false);
  const canvasReady = useSceneStore((state) => state.canvasReady);
  const activeSceneId = useSceneStore((state) => state.activeSceneId);
  const effectiveDpr = Math.min(capabilities.dprCap, dprOverride ?? capabilities.dprCap);

  const isDynamicPhysicsActive =
    capabilities.enablePhysics &&
    !physicsFailed &&
    (activeSceneId === "customization" || activeSceneId === "marketplace");

  return (
    <SceneErrorBoundary onError={() => useSceneStore.getState().markWebglFailed()}>
      <div
        aria-hidden="true"
        data-scene-canvas-wrapper="true"
        data-scene-tier={capabilities.tier}
        data-physics-active={isDynamicPhysicsActive ? "true" : "false"}
        className={`z-base pointer-events-none fixed inset-0 transition-opacity duration-slow ease-mm-out ${
          canvasReady ? "opacity-100" : "opacity-0"
        }`}
      >
        <Canvas
          frameloop="demand"
          dpr={effectiveDpr}
          shadows={capabilities.enableSoftShadows ? "percentage" : false}
          camera={{ position: [0.15, 1.55, 4.75], fov: 37, near: 0.1, far: 40 }}
          gl={{
            antialias: capabilities.antialias,
            powerPreference: "high-performance",
            alpha: false,
            stencil: false,
          }}
          onCreated={({ gl }) => {
            gl.outputColorSpace = THREE.SRGBColorSpace;
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.08;
          }}
        >
          {!capabilities.isSoftwareGl ? (
            <PerformanceMonitor
              onDecline={() => {
                setDprOverride((prev) => {
                  const base = prev ?? capabilities.dprCap;
                  const next = Math.max(0.85, Number((base - 0.25).toFixed(2)));
                  if (next <= 0.85) {
                    useSceneStore.getState().demoteForPerformance();
                  }
                  return next;
                });
              }}
            />
          ) : null}

          <SceneDirector capabilities={capabilities} />
          <SceneEnvironment capabilities={capabilities} />
          {children ?? (
            <>
              <HeroObject
                hiddenForDynamicPhysics={isDynamicPhysicsActive}
                isSoftwareGl={capabilities.isSoftwareGl}
              />
              {isDynamicPhysicsActive ? (
                <SceneErrorBoundary onError={() => setPhysicsFailed(true)}>
                  <React.Suspense fallback={null}>
                    <LazyWorkbenchPhysics
                      activeSceneId={activeSceneId}
                      capabilities={capabilities}
                    />
                  </React.Suspense>
                </SceneErrorBoundary>
              ) : null}
            </>
          )}
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
