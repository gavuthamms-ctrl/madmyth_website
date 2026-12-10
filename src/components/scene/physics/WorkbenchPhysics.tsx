"use client";

import * as React from "react";
import { useFrame } from "@react-three/fiber";
import {
  CuboidCollider,
  Physics,
  RigidBody,
  useRapier,
  type RapierRigidBody,
} from "@react-three/rapier";
import * as THREE from "three";

import { ComponentProps } from "@/components/scene/props/ComponentProps";
import type { QualityCapabilities } from "@/components/scene/quality";
import type { HeroSubPartName, SceneId } from "@/components/scene/scene.config";
import { useSceneStore } from "@/components/scene/useSceneProgress";
import { resolveScenePalette } from "@/config/scene-tokens";

type ModularSnapPart = Extract<HeroSubPartName, "mcu" | "antenna" | "sensor" | "battery">;

interface SnapModuleSpec {
  id: ModularSnapPart;
  label: string;
  size: readonly [number, number, number];
  /** Exact snapped slot coordinate on the stationary base PCB */
  slotPos: readonly [number, number, number];
  /** Deterministic resting pose around the PCB before snapping */
  initialPos: readonly [number, number, number];
  initialRot: readonly [number, number, number];
}

const BOARD_ORIGIN: readonly [number, number, number] = [0.95, -0.5, 0.0];

const SNAP_MODULES: readonly SnapModuleSpec[] = [
  {
    id: "mcu",
    label: "MCU Shield",
    size: [0.76, 0.14, 0.7],
    slotPos: [BOARD_ORIGIN[0] + 0.14, BOARD_ORIGIN[1] + 0.12, BOARD_ORIGIN[2]],
    initialPos: [BOARD_ORIGIN[0] + 0.22, BOARD_ORIGIN[1] + 0.72, BOARD_ORIGIN[2] - 0.96],
    initialRot: [0.08, 0.24, -0.05],
  },
  {
    id: "antenna",
    label: "RF Antenna",
    size: [0.46, 0.08, 0.64],
    slotPos: [BOARD_ORIGIN[0] + 0.96, BOARD_ORIGIN[1] + 0.09, BOARD_ORIGIN[2]],
    initialPos: [BOARD_ORIGIN[0] + 1.48, BOARD_ORIGIN[1] + 0.64, BOARD_ORIGIN[2] + 0.78],
    initialRot: [-0.05, -0.32, 0.04],
  },
  {
    id: "sensor",
    label: "Sensor Breakout",
    size: [0.54, 0.1, 0.44],
    slotPos: [BOARD_ORIGIN[0] - 0.72, BOARD_ORIGIN[1] + 0.12, BOARD_ORIGIN[2] - 0.18],
    initialPos: [BOARD_ORIGIN[0] - 0.95, BOARD_ORIGIN[1] + 0.78, BOARD_ORIGIN[2] - 0.88],
    initialRot: [0.06, -0.18, 0.08],
  },
  {
    id: "battery",
    label: "LiPo Battery",
    size: [1.15, 0.14, 0.68],
    slotPos: [BOARD_ORIGIN[0] + 0.08, BOARD_ORIGIN[1] + 0.12, BOARD_ORIGIN[2] + 0.86],
    initialPos: [BOARD_ORIGIN[0] - 0.18, BOARD_ORIGIN[1] + 0.68, BOARD_ORIGIN[2] + 1.25],
    initialRot: [0.04, 0.14, -0.04],
  },
] as const;

const _snapPos = new THREE.Vector3();
const _nextPos = new THREE.Vector3();

/**
 * Keeps R3F frameloop="demand" rendering cleanly while Rapier bodies are awake,
 * then stops invalidating automatically once bodies settle/sleep.
 * On Software WebGL (SwiftShader), caps continuous settling frames per reset/interaction.
 */
function PhysicsWakeInvalidator({ isSoftwareGl }: { isSoftwareGl: boolean }) {
  const { world } = useRapier();
  const physicsResetNonce = useSceneStore((state) => state.physicsResetNonce);
  const nudgeNonce = useSceneStore((state) => state.nudgeNonce);
  const snappedParts = useSceneStore((state) => state.snappedParts);
  const swFramesRemainingRef = React.useRef(26);

  React.useEffect(() => {
    swFramesRemainingRef.current = 26;
    useSceneStore.getState().requestFrame();
  }, [physicsResetNonce, nudgeNonce, snappedParts]);

  useFrame((state) => {
    const store = useSceneStore.getState();
    if (!store.isActive) return;

    let awakeCount = 0;
    world.forEachActiveRigidBody((body) => {
      if (body.isDynamic() && !body.isSleeping()) {
        awakeCount += 1;
      }
    });

    if (isSoftwareGl) {
      if (swFramesRemainingRef.current > 0) {
        swFramesRemainingRef.current -= 1;
        state.invalidate();
      }
      return;
    }

    if (awakeCount > 0) {
      state.invalidate();
    }
  });

  return null;
}

/**
 * Scene 4 Dynamic Modular Snap Workbench:
 * - Stationary base PCB + ghost slot outlines.
 * - 4 modular sub-parts spawn as dynamic Rapier bodies around the board;
 *   snapping transitions them cleanly into kinematicPosition onto their exact slots.
 */
function CustomizationSnapWorkbench({ resetNonce }: { resetNonce: number }) {
  const palette = React.useMemo(() => resolveScenePalette(), []);
  const snappedParts = useSceneStore((state) => state.snappedParts);
  const bodyRefs = React.useRef<Record<ModularSnapPart, RapierRigidBody | null>>({
    mcu: null,
    antenna: null,
    sensor: null,
    battery: null,
  });

  const resources = React.useMemo(() => {
    const baseGeo = new THREE.BoxGeometry(2.55, 0.08, 1.32);
    const headerGeo = new THREE.BoxGeometry(2.04, 0.09, 0.11);
    const bootBaseGeo = new THREE.BoxGeometry(0.24, 0.055, 0.24);
    const bootCapGeo = new THREE.CylinderGeometry(0.072, 0.082, 0.065, 18);

    const pcbMat = new THREE.MeshStandardMaterial({
      color: palette.solderMask,
      roughness: 0.78,
      metalness: 0.12,
    });
    const metalMat = new THREE.MeshStandardMaterial({
      color: palette.brushedMetal,
      roughness: 0.3,
      metalness: 0.88,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: palette.goldPad,
      roughness: 0.28,
      metalness: 0.92,
    });
    const batteryMat = new THREE.MeshStandardMaterial({
      color: palette.batteryWrap,
      roughness: 0.48,
      metalness: 0.35,
    });
    const shroudMat = new THREE.MeshStandardMaterial({
      color: palette.ink800,
      roughness: 0.72,
      metalness: 0.08,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: palette.signal,
      emissive: palette.signal,
      emissiveIntensity: 0.35,
      roughness: 0.35,
      metalness: 0.18,
    });
    const ghostIdleMat = new THREE.LineBasicMaterial({
      color: palette.cream400,
      transparent: true,
      opacity: 0.55,
    });
    const ghostSnappedMat = new THREE.LineBasicMaterial({
      color: palette.signal,
      transparent: true,
      opacity: 0.95,
    });

    const moduleGeos: Record<ModularSnapPart, THREE.BoxGeometry> = {
      mcu: new THREE.BoxGeometry(0.76, 0.14, 0.7),
      antenna: new THREE.BoxGeometry(0.46, 0.08, 0.64),
      sensor: new THREE.BoxGeometry(0.54, 0.1, 0.44),
      battery: new THREE.BoxGeometry(1.15, 0.14, 0.68),
    };

    const ghostEdgeGeos: Record<ModularSnapPart, THREE.EdgesGeometry> = {
      mcu: new THREE.EdgesGeometry(new THREE.BoxGeometry(0.8, 0.16, 0.74)),
      antenna: new THREE.EdgesGeometry(new THREE.BoxGeometry(0.5, 0.1, 0.68)),
      sensor: new THREE.EdgesGeometry(new THREE.BoxGeometry(0.58, 0.12, 0.48)),
      battery: new THREE.EdgesGeometry(new THREE.BoxGeometry(1.19, 0.16, 0.72)),
    };

    return {
      baseGeo,
      headerGeo,
      bootBaseGeo,
      bootCapGeo,
      pcbMat,
      metalMat,
      goldMat,
      batteryMat,
      shroudMat,
      accentMat,
      ghostIdleMat,
      ghostSnappedMat,
      moduleGeos,
      ghostEdgeGeos,
    };
  }, [palette]);

  React.useEffect(() => {
    return () => {
      resources.baseGeo.dispose();
      resources.headerGeo.dispose();
      resources.bootBaseGeo.dispose();
      resources.bootCapGeo.dispose();
      resources.pcbMat.dispose();
      resources.metalMat.dispose();
      resources.goldMat.dispose();
      resources.batteryMat.dispose();
      resources.shroudMat.dispose();
      resources.accentMat.dispose();
      resources.ghostIdleMat.dispose();
      resources.ghostSnappedMat.dispose();
      for (const geo of Object.values(resources.moduleGeos)) geo.dispose();
      for (const geo of Object.values(resources.ghostEdgeGeos)) geo.dispose();
    };
  }, [resources]);

  useFrame((state, delta) => {
    const store = useSceneStore.getState();
    const dt = Math.min(delta, 0.1);
    const lerpAlpha = 1 - Math.exp(-10 * dt);
    let movingKinematic = false;

    for (const mod of SNAP_MODULES) {
      const body = bodyRefs.current[mod.id];
      if (!body) continue;

      if (store.snappedParts[mod.id]) {
        const current = body.translation();
        _snapPos.set(mod.slotPos[0], mod.slotPos[1], mod.slotPos[2]);
        _nextPos.set(current.x, current.y, current.z).lerp(_snapPos, lerpAlpha);
        body.setNextKinematicTranslation({ x: _nextPos.x, y: _nextPos.y, z: _nextPos.z });
        body.setNextKinematicRotation({ x: 0, y: 0, z: 0, w: 1 });
        if (_nextPos.distanceToSquared(_snapPos) > 0.0001) {
          movingKinematic = true;
        }
      }
    }

    if (movingKinematic && store.isActive) {
      state.invalidate();
    }
  });

  const materialForPart = (part: ModularSnapPart): THREE.Material => {
    switch (part) {
      case "mcu":
        return resources.metalMat;
      case "antenna":
        return resources.goldMat;
      case "sensor":
        return resources.pcbMat;
      case "battery":
        return resources.batteryMat;
    }
  };

  return (
    <group key={`customization-workbench-${resetNonce}`} name="scene4_customization_workbench">
      {/* Stationary base PCB anchored on the bench */}
      <RigidBody
        type="fixed"
        colliders="cuboid"
        position={[BOARD_ORIGIN[0], BOARD_ORIGIN[1], BOARD_ORIGIN[2]]}
      >
        <mesh geometry={resources.baseGeo} material={resources.pcbMat} receiveShadow castShadow />
        <mesh
          position={[0, 0.065, -0.54]}
          geometry={resources.headerGeo}
          material={resources.shroudMat}
        />
        <mesh
          position={[0, 0.065, 0.54]}
          geometry={resources.headerGeo}
          material={resources.shroudMat}
        />
        {/* Single orange boot switch accent preserved on the base board */}
        <mesh
          position={[-0.68, 0.055, 0.24]}
          geometry={resources.bootBaseGeo}
          material={resources.shroudMat}
        />
        <mesh
          position={[-0.68, 0.1, 0.24]}
          geometry={resources.bootCapGeo}
          material={resources.accentMat}
        />
      </RigidBody>

      {/* Ghost outline target slots (turn signal-orange when snapped) */}
      {SNAP_MODULES.map((mod) => (
        <lineSegments
          key={`ghost-${mod.id}`}
          position={[mod.slotPos[0], mod.slotPos[1], mod.slotPos[2]]}
          geometry={resources.ghostEdgeGeos[mod.id]}
          material={snappedParts[mod.id] ? resources.ghostSnappedMat : resources.ghostIdleMat}
        />
      ))}

      {/* Dynamic -> KinematicPosition snappable hardware modules */}
      {SNAP_MODULES.map((mod) => {
        const isSnapped = snappedParts[mod.id];
        return (
          <RigidBody
            key={`${mod.id}-${resetNonce}`}
            ref={(el) => {
              bodyRefs.current[mod.id] = el;
            }}
            type={isSnapped ? "kinematicPosition" : "dynamic"}
            colliders="cuboid"
            canSleep
            position={[mod.initialPos[0], mod.initialPos[1], mod.initialPos[2]]}
            rotation={[mod.initialRot[0], mod.initialRot[1], mod.initialRot[2]]}
            linearDamping={0.5}
            angularDamping={0.6}
            restitution={0.22}
            friction={0.8}
          >
            <mesh
              geometry={resources.moduleGeos[mod.id]}
              material={materialForPart(mod.id)}
              castShadow
              receiveShadow
            />
          </RigidBody>
        );
      })}
    </group>
  );
}

export interface WorkbenchPhysicsProps {
  activeSceneId: SceneId;
  capabilities: QualityCapabilities;
}

/**
 * Lazy-loaded Rapier Physics Stage for Scenes 4 & 5 ONLY.
 * Fixed 1/60 timestep, cuboid colliders only, sleeping enabled, deterministic reset.
 */
export default function WorkbenchPhysics({ activeSceneId, capabilities }: WorkbenchPhysicsProps) {
  const isActive = useSceneStore((state) => state.isActive);
  const physicsResetNonce = useSceneStore((state) => state.physicsResetNonce);

  const isCustomization = activeSceneId === "customization";
  const isMarketplace = activeSceneId === "marketplace";

  if (!capabilities.enablePhysics || (!isCustomization && !isMarketplace)) {
    return null;
  }

  const maxProps = capabilities.tier === "high" ? 24 : Math.min(10, capabilities.maxDynamicBodies);

  return (
    <Physics
      gravity={[0, -9.81, 0]}
      timeStep={1 / 60}
      colliders="cuboid"
      updateLoop="follow"
      paused={!isActive}
    >
      <PhysicsWakeInvalidator isSoftwareGl={capabilities.isSoftwareGl} />

      {/* Grounded bench plane collider + invisible containment perimeter */}
      <RigidBody type="fixed" name="bench_floor_collider">
        <CuboidCollider args={[8, 0.25, 8]} position={[0, -0.82, 0]} />
        <CuboidCollider args={[0.15, 1.5, 4]} position={[-0.45, 0.2, 0]} />
        <CuboidCollider args={[0.15, 1.5, 4]} position={[3.1, 0.2, 0]} />
        <CuboidCollider args={[4, 1.5, 0.15]} position={[1.3, 0.2, -2.1]} />
        <CuboidCollider args={[4, 1.5, 0.15]} position={[1.3, 0.2, 2.1]} />
      </RigidBody>

      {isCustomization ? <CustomizationSnapWorkbench resetNonce={physicsResetNonce} /> : null}
      {isMarketplace ? <ComponentProps maxProps={maxProps} resetNonce={physicsResetNonce} /> : null}
    </Physics>
  );
}
