"use client";

import * as React from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

import type { QualityCapabilities } from "@/components/scene/quality";
import { resolveScenePalette } from "@/config/scene-tokens";

export interface SceneEnvironmentProps {
  capabilities: QualityCapabilities;
}

/**
 * Baked-aesthetic bench-lamp studio environment:
 * - Zero-dependency procedural PMREM RoomEnvironment for crisp metallic/gold PBR reflections
 * - Single warm key light (the "bench lamp") + cool low-intensity rim light
 * - Subtle dark bench ground plane with baked-style radial contact falloff
 * - Disposes PMREM textures, geometries, and materials cleanly on unmount
 */
export function SceneEnvironment({ capabilities }: SceneEnvironmentProps) {
  const getThree = useThree((state) => state.get);
  const keyLightRef = React.useRef<THREE.DirectionalLight>(null);
  const palette = React.useMemo(() => resolveScenePalette(), []);

  // Configure directional light shadow frustum imperatively (avoids Tailwind shadow-* collisions)
  React.useEffect(() => {
    const light = keyLightRef.current;
    if (!light) return;
    light.shadow.mapSize.set(1024, 1024);
    light.shadow.camera.near = 0.5;
    light.shadow.camera.far = 16;
    light.shadow.camera.left = -4;
    light.shadow.camera.right = 4;
    light.shadow.camera.top = 4;
    light.shadow.camera.bottom = -4;
    light.shadow.bias = -0.0005;
    light.shadow.normalBias = 0.02;
    light.shadow.camera.updateProjectionMatrix();
  }, [capabilities.enableSoftShadows]);

  // Generate procedural studio reflection map once and dispose on unmount
  React.useEffect(() => {
    if (!capabilities.enableHdriReflections) return;

    const { gl, scene } = getThree();
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const renderTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = renderTarget.texture;
    scene.environmentIntensity = 0.72;

    roomEnv.dispose();
    pmrem.dispose();

    return () => {
      if (scene.environment === renderTarget.texture) {
        scene.environment = null;
      }
      renderTarget.dispose();
    };
  }, [getThree, capabilities.enableHdriReflections]);

  // Procedural baked radial contact-shadow & bench grain texture (zero external file 404s)
  const benchTexture = React.useMemo(() => {
    if (typeof document === "undefined") return null;
    const { gl } = getThree();
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = palette.ink950;
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = palette.line;
    ctx.globalAlpha = 0.24;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 512; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
    const pool = ctx.createRadialGradient(256, 256, 20, 256, 256, 240);
    pool.addColorStop(0, palette.benchGlowInner);
    pool.addColorStop(0.55, palette.benchGlowMid);
    pool.addColorStop(1, palette.benchGlowOuter);
    ctx.fillStyle = pool;
    ctx.fillRect(0, 0, 512, 512);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    tex.needsUpdate = true;
    return tex;
  }, [
    getThree,
    palette.ink950,
    palette.line,
    palette.benchGlowInner,
    palette.benchGlowMid,
    palette.benchGlowOuter,
  ]);

  React.useEffect(() => {
    return () => {
      benchTexture?.dispose();
    };
  }, [benchTexture]);

  return (
    <>
      <color attach="background" args={[palette.ink950]} />
      <fog attach="fog" args={[palette.ink950, 7.5, 18]} />

      <hemisphereLight args={[palette.warmLampLight, palette.ink950, 0.35]} />

      {/* Warm bench-lamp key light */}
      <directionalLight
        ref={keyLightRef}
        position={[3.6, 5.4, 3.2]}
        intensity={2.2}
        color={palette.warmLampLight}
        castShadow={capabilities.enableSoftShadows}
      />

      {/* Cool low-intensity rim light to separate dark silhouettes */}
      <directionalLight
        position={[-4.2, 2.4, -3.6]}
        intensity={0.85}
        color={palette.coolRimLight}
      />

      {/* Grounded bench surface plane */}
      <mesh
        name="bench_surface"
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.15, 0]}
        receiveShadow={capabilities.enableSoftShadows}
      >
        <planeGeometry args={[18, 18]} />
        <meshStandardMaterial
          map={benchTexture}
          color={palette.ink900}
          roughness={0.92}
          metalness={0.08}
        />
      </mesh>
    </>
  );
}
