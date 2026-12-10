"use client";

import * as React from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import {
  HERO_EXPLODE_OFFSETS,
  HERO_OBJECT,
  PROCESS_REASSEMBLY_ORDER,
  sampleSceneAtProgress,
  type HeroObjectId,
  type HeroSubPartName,
} from "@/components/scene/scene.config";
import { createAccentEdgeMaterial } from "@/components/scene/shaders/accentEdgeShader";
import { useSceneStore } from "@/components/scene/useSceneProgress";
import { resolveScenePalette, type ScenePalette } from "@/config/scene-tokens";

export interface HeroObjectProps {
  /** Swappable via HERO_OBJECT in scene.config.ts */
  heroObject?: HeroObjectId;
  /** Suppresses kinematic hero visibility while dynamic physics takes over in Scenes 4 & 5 */
  hiddenForDynamicPhysics?: boolean;
  isSoftwareGl?: boolean;
}

/**
 * Generates a crisp procedural 1024x512 PCB top silkscreen & copper-trace texture.
 * Zero external file 404s; strictly SRGBColorSpace + max anisotropy.
 */
function createPcbTopTexture(
  palette: ScenePalette,
  maxAnisotropy: number,
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Matte charcoal solder-mask base
  ctx.fillStyle = palette.solderMask;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle fiberglass weave micro-grid
  ctx.strokeStyle = palette.ink800;
  ctx.globalAlpha = 0.28;
  ctx.lineWidth = 1;
  for (let x = 0; x < 1024; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y < 512; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Copper/gold PCB signal traces (bus lanes radiating from MCU center)
  ctx.globalAlpha = 0.52;
  ctx.strokeStyle = palette.copperTrace;
  ctx.lineWidth = 3;
  const traceOffsets = [-120, -92, -64, -36, 36, 64, 92, 120];
  for (const offset of traceOffsets) {
    ctx.beginPath();
    ctx.moveTo(500, 256 + offset * 0.45);
    ctx.lineTo(360, 256 + offset * 0.72);
    ctx.lineTo(160, 256 + offset);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(540, 256 + offset * 0.45);
    ctx.lineTo(700, 256 + offset * 0.68);
    ctx.lineTo(880, 256 + offset * 0.92);
    ctx.stroke();
  }

  // Gold plated via pads along trace endpoints
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = palette.goldPad;
  for (let i = 0; i < 16; i += 1) {
    const x = 148 + i * 48;
    // Top & bottom header via rows
    ctx.beginPath();
    ctx.arc(x, 42, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, 470, 8, 0, Math.PI * 2);
    ctx.fill();

    // Inner drill hole
    ctx.fillStyle = palette.ink950;
    ctx.beginPath();
    ctx.arc(x, 42, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, 470, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = palette.goldPad;
  }

  // Four corner mounting holes with gold ground ring
  const corners: readonly [number, number][] = [
    [54, 54],
    [970, 54],
    [54, 458],
    [970, 458],
  ];
  for (const [cx, cy] of corners) {
    ctx.fillStyle = palette.goldPad;
    ctx.beginPath();
    ctx.arc(cx, cy, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = palette.ink950;
    ctx.beginPath();
    ctx.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx.fill();
  }

  // Warm cream silkscreen markings (placeholder engineering revision)
  ctx.globalAlpha = 0.85;
  ctx.strokeStyle = palette.cream50;
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 976, 464);

  ctx.fillStyle = palette.cream50;
  ctx.font = "600 22px monospace";
  ctx.fillText("MADMYTH // MM-ESP32-DEV", 104, 112);
  ctx.font = "400 15px monospace";
  ctx.fillStyle = palette.cream400;
  ctx.fillText("REV P0 · PROCEDURAL PLACEHOLDER", 104, 138);
  ctx.fillText("3V3  GND  IO04  IO05  SDA  SCL  TX  RX", 150, 444);
  ctx.fillText("BOOT", 232, 366);
  ctx.fillText("RF-ANT", 844, 114);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a subtle brushed-metal silkscreen texture for the MCU RF shield can.
 */
function createShieldTexture(
  palette: ScenePalette,
  maxAnisotropy: number,
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = palette.brushedMetal;
  ctx.fillRect(0, 0, 512, 512);

  // Fine horizontal brushed-metal lines
  ctx.strokeStyle = palette.cream50;
  ctx.globalAlpha = 0.14;
  ctx.lineWidth = 1;
  for (let y = 0; y < 512; y += 3) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Laser-etched MADMYTH monogram & spec stamp
  ctx.globalAlpha = 0.72;
  ctx.strokeStyle = palette.ink800;
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, 440, 440);

  ctx.fillStyle = palette.ink800;
  ctx.font = "700 84px sans-serif";
  ctx.fillText("M", 222, 232);
  ctx.font = "600 22px monospace";
  ctx.fillText("MM32-WROOM", 182, 294);
  ctx.font = "400 16px monospace";
  ctx.fillText("2.4GHZ · DUAL-CORE", 168, 326);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a chamfered rounded-corner PCB ExtrudeGeometry centered at origin.
 */
function createChamferedBoardGeometry(
  width: number,
  depth: number,
  thickness: number,
): THREE.BufferGeometry {
  const hw = width / 2;
  const hd = depth / 2;
  const c = 0.08;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + c, -hd);
  shape.lineTo(hw - c, -hd);
  shape.lineTo(hw, -hd + c);
  shape.lineTo(hw, hd - c);
  shape.lineTo(hw - c, hd);
  shape.lineTo(-hw + c, hd);
  shape.lineTo(-hw, hd - c);
  shape.lineTo(-hw, -hd + c);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  return geo;
}

const _targetVec = new THREE.Vector3();
const _partOffset = new THREE.Vector3();

/**
 * PROCEDURAL PLACEHOLDER HERO BOARD (ESP32-Class Custom Dev Board)
 *
 * Clearly labelled procedural placeholder matching the exact artist GLB drop-in contract
 * in docs/design/ASSET_REQUIREMENTS.md:
 *   Named nodes: pcb, mcu, antenna, headers, sensor, battery.
 *   Material rules: matte black solder-mask, brushed metal shield, gold pads,
 *   and ONE orange signal accent component (tactile boot switch) with subtle Fresnel rim glow.
 */
export function HeroObject({
  heroObject = HERO_OBJECT,
  hiddenForDynamicPhysics = false,
  isSoftwareGl = false,
}: HeroObjectProps) {
  const getThree = useThree((state) => state.get);
  const palette = React.useMemo(() => resolveScenePalette(), []);

  const rootRef = React.useRef<THREE.Group>(null);
  const partRefs = React.useRef<Record<HeroSubPartName, THREE.Group | null>>({
    pcb: null,
    mcu: null,
    antenna: null,
    headers: null,
    sensor: null,
    battery: null,
  });
  const pinInstancesRef = React.useRef<THREE.InstancedMesh>(null);
  const smdInstancesRef = React.useRef<THREE.InstancedMesh>(null);
  const packageBoxRef = React.useRef<THREE.LineSegments>(null);
  const idleAngleRef = React.useRef(0);

  // Build shared procedural geometries, materials, and CanvasTextures once; dispose cleanly on unmount
  const resources = React.useMemo(() => {
    const { gl } = getThree();
    const maxAniso = gl.capabilities.getMaxAnisotropy();

    const pcbTexture = createPcbTopTexture(palette, maxAniso);
    const shieldTexture = createShieldTexture(palette, maxAniso);

    const boardGeo = createChamferedBoardGeometry(2.6, 1.32, 0.065);
    const boardTopPlateGeo = new THREE.PlaneGeometry(2.48, 1.22);
    const pinGeo = new THREE.BoxGeometry(0.026, 0.24, 0.026);
    const smdGeo = new THREE.BoxGeometry(0.06, 0.025, 0.032);
    const packageEdgesGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.25, 1.55, 2.05));

    const wireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.35, -0.18, 0.0),
      new THREE.Vector3(-0.62, -0.22, 0.24),
      new THREE.Vector3(-0.84, -0.06, 0.16),
    ]);
    const batteryLeadGeo = new THREE.TubeGeometry(wireCurve, 18, 0.018, 6, false);

    const solderMaskMat = new THREE.MeshStandardMaterial({
      color: palette.solderMask,
      roughness: 0.8,
      metalness: 0.1,
    });

    const pcbTopMat = new THREE.MeshStandardMaterial({
      map: pcbTexture,
      roughness: 0.74,
      metalness: 0.14,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });

    const brushedMetalMat = new THREE.MeshPhysicalMaterial({
      map: shieldTexture,
      color: palette.brushedMetal,
      roughness: 0.28,
      metalness: 0.9,
      anisotropy: isSoftwareGl ? 0 : 0.65,
      clearcoat: 0.1,
    });

    const usbShellMat = new THREE.MeshStandardMaterial({
      color: palette.brushedMetal,
      roughness: 0.32,
      metalness: 0.88,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: palette.goldPad,
      roughness: 0.26,
      metalness: 0.92,
    });

    const siliconMat = new THREE.MeshStandardMaterial({
      color: palette.siliconPackage,
      roughness: 0.62,
      metalness: 0.12,
    });

    const headerShroudMat = new THREE.MeshStandardMaterial({
      color: palette.ink800,
      roughness: 0.72,
      metalness: 0.06,
    });

    const batteryWrapMat = new THREE.MeshStandardMaterial({
      color: palette.batteryWrap,
      roughness: 0.45,
      metalness: 0.38,
    });

    const accentBundle = createAccentEdgeMaterial(palette.signal, palette.signalHover);

    const packageLineMat = new THREE.LineBasicMaterial({
      color: palette.cream400,
      transparent: true,
      opacity: 0,
    });

    return {
      pcbTexture,
      shieldTexture,
      boardGeo,
      boardTopPlateGeo,
      pinGeo,
      smdGeo,
      packageEdgesGeo,
      batteryLeadGeo,
      solderMaskMat,
      pcbTopMat,
      brushedMetalMat,
      usbShellMat,
      goldMat,
      siliconMat,
      headerShroudMat,
      batteryWrapMat,
      accentMat: accentBundle.material,
      setAccentGlow: accentBundle.setGlowIntensity,
      packageLineMat,
    };
  }, [getThree, palette, isSoftwareGl]);

  React.useEffect(() => {
    return () => {
      resources.pcbTexture?.dispose();
      resources.shieldTexture?.dispose();
      resources.boardGeo.dispose();
      resources.boardTopPlateGeo.dispose();
      resources.pinGeo.dispose();
      resources.smdGeo.dispose();
      resources.packageEdgesGeo.dispose();
      resources.batteryLeadGeo.dispose();
      resources.solderMaskMat.dispose();
      resources.pcbTopMat.dispose();
      resources.brushedMetalMat.dispose();
      resources.usbShellMat.dispose();
      resources.goldMat.dispose();
      resources.siliconMat.dispose();
      resources.headerShroudMat.dispose();
      resources.batteryWrapMat.dispose();
      resources.accentMat.dispose();
      resources.packageLineMat.dispose();
    };
  }, [resources]);

  // Populate InstancedMesh for 32 gold header pins & 18 SMD passives (2 draw calls total)
  React.useEffect(() => {
    const dummy = new THREE.Object3D();

    if (pinInstancesRef.current) {
      let idx = 0;
      for (const zRow of [-0.54, 0.54]) {
        for (let i = 0; i < 16; i += 1) {
          const x = -0.94 + i * 0.125;
          dummy.position.set(x, -0.05, zRow);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          pinInstancesRef.current.setMatrixAt(idx, dummy.matrix);
          idx += 1;
        }
      }
      pinInstancesRef.current.instanceMatrix.needsUpdate = true;
      pinInstancesRef.current.computeBoundingSphere();
    }

    if (smdInstancesRef.current) {
      let idx = 0;
      for (let i = 0; i < 18; i += 1) {
        const col = i % 6;
        const row = Math.floor(i / 6);
        dummy.position.set(-0.62 + col * 0.14, 0.052, -0.26 + row * 0.18);
        dummy.rotation.set(0, row === 1 ? Math.PI / 2 : 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        smdInstancesRef.current.setMatrixAt(idx, dummy.matrix);
        idx += 1;
      }
      smdInstancesRef.current.instanceMatrix.needsUpdate = true;
      smdInstancesRef.current.computeBoundingSphere();
    }
  }, [heroObject]);

  useFrame((state, delta) => {
    const root = rootRef.current;
    if (!root) return;

    const store = useSceneStore.getState();
    const sampled = sampleSceneAtProgress(store.globalProgress);
    const dt = Math.min(delta, 0.1);
    const damp = isSoftwareGl ? 1 : 1 - Math.exp(-7.5 * dt);

    // Subtle idle rotation (capped and smooth; disabled on scenes with 0 idleSpinSpeed)
    if (sampled.idleSpinSpeed > 0 && !isSoftwareGl) {
      idleAngleRef.current += sampled.idleSpinSpeed * dt;
    }

    // Clamp pointer parallax strictly within +/- 6 degrees (~0.104 rad)
    const maxParallaxRad = THREE.MathUtils.degToRad(5.5);
    const targetRotX = sampled.objectRotation[0] + store.pointerY * maxParallaxRad;
    const targetRotY =
      sampled.objectRotation[1] +
      (sampled.idleSpinSpeed > 0 ? Math.sin(idleAngleRef.current) * 0.16 : 0) +
      store.pointerX * maxParallaxRad;
    const targetRotZ = sampled.objectRotation[2];

    _targetVec.set(sampled.objectPosition[0], sampled.objectPosition[1], sampled.objectPosition[2]);
    root.position.lerp(_targetVec, damp);
    root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, targetRotX, damp);
    root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, targetRotY, damp);
    root.rotation.z = THREE.MathUtils.lerp(root.rotation.z, targetRotZ, damp);

    const nextScale = THREE.MathUtils.lerp(root.scale.x, sampled.objectScale, damp);
    root.scale.setScalar(nextScale);

    // Update accent rim glow intensity
    resources.setAccentGlow(sampled.accentGlow);

    // Update conclusion dispatch box silhouette opacity (Scene 8) via ref
    if (packageBoxRef.current) {
      const boxMaterial = packageBoxRef.current.material;
      if (boxMaterial instanceof THREE.LineBasicMaterial) {
        boxMaterial.opacity = THREE.MathUtils.lerp(
          boxMaterial.opacity,
          sampled.packageBoxOpacity,
          damp,
        );
        packageBoxRef.current.visible = boxMaterial.opacity > 0.02;
      }
    }

    // Per-part kinematic explode / Scene 6 sequential reassembly
    let partNeedsSettle = false;
    const isProcessScene = sampled.activeScene.id === "process";
    for (const partName of Object.keys(HERO_EXPLODE_OFFSETS) as HeroSubPartName[]) {
      const partGroup = partRefs.current[partName];
      if (!partGroup) continue;

      const baseOffset = HERO_EXPLODE_OFFSETS[partName];
      let partExplode = sampled.explodeFactor;

      if (isProcessScene) {
        // Scene 6: Reassemble sub-parts step-by-step across the 6 steps
        const orderIdx = PROCESS_REASSEMBLY_ORDER.indexOf(partName);
        const stepStart = orderIdx / PROCESS_REASSEMBLY_ORDER.length;
        const stepEnd = (orderIdx + 1) / PROCESS_REASSEMBLY_ORDER.length;
        const assembledProgress = THREE.MathUtils.clamp(
          (sampled.localProgress - stepStart) / Math.max(0.01, stepEnd - stepStart),
          0,
          1,
        );
        partExplode = (1 - assembledProgress) * 0.85;
      }

      _partOffset.set(
        baseOffset[0] * partExplode,
        baseOffset[1] * partExplode,
        baseOffset[2] * partExplode,
      );
      partGroup.position.lerp(_partOffset, damp);
      if (partGroup.position.distanceToSquared(_partOffset) > 0.00005) {
        partNeedsSettle = true;
      }
    }

    if (
      !isSoftwareGl &&
      store.isActive &&
      (sampled.idleSpinSpeed > 0 ||
        partNeedsSettle ||
        root.position.distanceToSquared(_targetVec) > 0.00005 ||
        Math.abs(root.rotation.y - targetRotY) > 0.001 ||
        Math.abs(root.rotation.x - targetRotX) > 0.001)
    ) {
      state.invalidate();
    }
  });

  const showFullBoard = heroObject === "esp32-dev-board";
  const showMicrochipOnly = heroObject === "microchip";

  return (
    <group
      ref={rootRef}
      name={`hero_object_${heroObject}`}
      visible={!hiddenForDynamicPhysics}
      position={[0.75, -0.05, 0]}
      rotation={[0.32, -0.52, 0.06]}
    >
      {/* 1. pcb — Primary substrate, silkscreen, USB-C shell, SMD passives & ONE signal-orange boot switch */}
      {!showMicrochipOnly ? (
        <group
          name="pcb"
          ref={(el) => {
            partRefs.current.pcb = el;
          }}
        >
          <mesh
            geometry={resources.boardGeo}
            material={resources.solderMaskMat}
            castShadow
            receiveShadow
          />
          <mesh
            geometry={resources.boardTopPlateGeo}
            material={resources.pcbTopMat}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, 0.046, 0]}
            receiveShadow
          />

          {/* Brushed aluminium USB-C connector on left edge */}
          <mesh position={[-1.24, 0.085, 0]} material={resources.usbShellMat} castShadow>
            <boxGeometry args={[0.26, 0.1, 0.34]} />
          </mesh>
          <mesh position={[-1.36, 0.085, 0]} material={resources.siliconMat}>
            <boxGeometry args={[0.04, 0.055, 0.24]} />
          </mesh>

          {/* Instanced SMD passives (1 draw call) */}
          <instancedMesh
            ref={smdInstancesRef}
            args={[resources.smdGeo, resources.siliconMat, 18]}
          />

          {/* SINGLE SIGNAL ORANGE ACCENT PART: Tactile Boot Switch with custom Fresnel rim glow */}
          <group name="boot_switch_accent" position={[-0.68, 0.065, 0.24]}>
            <mesh material={resources.headerShroudMat} castShadow>
              <boxGeometry args={[0.24, 0.055, 0.24]} />
            </mesh>
            <mesh position={[0, 0.055, 0]} material={resources.accentMat} castShadow>
              <cylinderGeometry args={[0.072, 0.082, 0.065, 20]} />
            </mesh>
          </group>
        </group>
      ) : null}

      {/* 2. mcu — Brushed-metal RF shield can + silicon QFN package underneath */}
      <group
        name="mcu"
        ref={(el) => {
          partRefs.current.mcu = el;
        }}
      >
        {/* QFN Silicon Die Package seated on PCB */}
        <mesh position={[0.14, 0.072, 0]} material={resources.siliconMat} castShadow>
          <boxGeometry args={[0.42, 0.055, 0.42]} />
        </mesh>
        {/* Brushed metal RF shield can body (clean metal walls) */}
        <mesh position={[0.14, 0.14, 0]} material={resources.usbShellMat} castShadow>
          <boxGeometry args={[0.78, 0.13, 0.72]} />
        </mesh>
        {/* Laser-etched top cap plate on RF shield */}
        <mesh
          position={[0.14, 0.207, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          material={resources.brushedMetalMat}
        >
          <planeGeometry args={[0.76, 0.7]} />
        </mesh>
        {/* Gold perimeter solder fillet */}
        <mesh position={[0.14, 0.076, 0]} material={resources.goldMat}>
          <boxGeometry args={[0.82, 0.016, 0.76]} />
        </mesh>
      </group>

      {/* 3. antenna — PCB meander RF trace module & brass u.FL connector */}
      {showFullBoard ? (
        <group
          name="antenna"
          ref={(el) => {
            partRefs.current.antenna = el;
          }}
        >
          <mesh position={[1.02, 0.058, 0]} material={resources.solderMaskMat} castShadow>
            <boxGeometry args={[0.48, 0.035, 0.68]} />
          </mesh>
          {/* Gold meander antenna segments */}
          {[-0.22, -0.08, 0.06, 0.2].map((zPos, i) => (
            <mesh
              key={i}
              position={[1.04 + (i % 2 === 0 ? 0.03 : -0.03), 0.082, zPos]}
              material={resources.goldMat}
            >
              <boxGeometry args={[0.3, 0.012, 0.035]} />
            </mesh>
          ))}
          <mesh position={[0.84, 0.095, -0.22]} material={resources.goldMat} castShadow>
            <cylinderGeometry args={[0.048, 0.048, 0.045, 16]} />
          </mesh>
        </group>
      ) : null}

      {/* 4. headers — Dual-row 2.54mm pin headers (32 gold pins in 1 InstancedMesh) */}
      {!showMicrochipOnly ? (
        <group
          name="headers"
          ref={(el) => {
            partRefs.current.headers = el;
          }}
        >
          <mesh position={[0, 0.09, -0.54]} material={resources.headerShroudMat} castShadow>
            <boxGeometry args={[2.04, 0.11, 0.11]} />
          </mesh>
          <mesh position={[0, 0.09, 0.54]} material={resources.headerShroudMat} castShadow>
            <boxGeometry args={[2.04, 0.11, 0.11]} />
          </mesh>
          <instancedMesh ref={pinInstancesRef} args={[resources.pinGeo, resources.goldMat, 32]} />
        </group>
      ) : null}

      {/* 5. sensor — Daughter IMU / environmental sensor breakout module */}
      {showFullBoard ? (
        <group
          name="sensor"
          ref={(el) => {
            partRefs.current.sensor = el;
          }}
        >
          <mesh position={[-0.78, 0.24, -0.18]} material={resources.solderMaskMat} castShadow>
            <boxGeometry args={[0.56, 0.045, 0.44]} />
          </mesh>
          <mesh position={[-0.78, 0.285, -0.18]} material={resources.usbShellMat} castShadow>
            <boxGeometry args={[0.24, 0.06, 0.24]} />
          </mesh>
          <mesh position={[-0.78, 0.318, -0.18]} material={resources.goldMat}>
            <cylinderGeometry args={[0.042, 0.042, 0.016, 16]} />
          </mesh>
          {/* 4-pin vertical standoff bridge */}
          {[-0.12, -0.04, 0.04, 0.12].map((dx, i) => (
            <mesh key={i} position={[-0.78 + dx, 0.14, -0.32]} material={resources.goldMat}>
              <boxGeometry args={[0.022, 0.17, 0.022]} />
            </mesh>
          ))}
        </group>
      ) : null}

      {/* 6. battery — Underside LiPo pouch cell + JST shroud + routed lead */}
      {showFullBoard ? (
        <group
          name="battery"
          ref={(el) => {
            partRefs.current.battery = el;
          }}
        >
          <mesh position={[0.16, -0.2, 0]} material={resources.batteryWrapMat} castShadow>
            <boxGeometry args={[1.28, 0.16, 0.78]} />
          </mesh>
          <mesh position={[-0.48, -0.19, 0]} material={resources.usbShellMat}>
            <boxGeometry args={[0.08, 0.08, 0.66]} />
          </mesh>
          <mesh position={[-0.84, -0.06, 0.16]} material={resources.headerShroudMat}>
            <boxGeometry args={[0.16, 0.1, 0.2]} />
          </mesh>
          <mesh geometry={resources.batteryLeadGeo} material={resources.headerShroudMat} />
        </group>
      ) : null}

      {/* Scene 8 Dispatch Box Silhouette (wireframe hairline, fades in only on Conclusion) */}
      <lineSegments
        ref={packageBoxRef}
        name="conclusion_dispatch_box"
        geometry={resources.packageEdgesGeo}
        material={resources.packageLineMat}
        visible={false}
      />
    </group>
  );
}
