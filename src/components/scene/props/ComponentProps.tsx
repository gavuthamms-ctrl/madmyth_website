"use client";

import * as React from "react";
import { RigidBody, type RapierRigidBody } from "@react-three/rapier";
import * as THREE from "three";

import { useSceneStore } from "@/components/scene/useSceneProgress";
import { resolveScenePalette } from "@/config/scene-tokens";

type PropKind = "ic-chip" | "capacitor" | "resistor-pack" | "brass-standoff";

interface DeterministicPropSpec {
  id: string;
  kind: PropKind;
  position: readonly [number, number, number];
  rotation: readonly [number, number, number];
}

/**
 * Deterministic seed table for Scene 5 marketplace component props (zero Math.random).
 * Keeps all parts framed cleanly on the right-side workbench area [x: 0.05..2.05].
 */
function buildDeterministicPropSpecs(count: number): DeterministicPropSpec[] {
  const kinds: readonly PropKind[] = ["ic-chip", "capacitor", "resistor-pack", "brass-standoff"];
  const specs: DeterministicPropSpec[] = [];
  const cols = 4;

  for (let i = 0; i < count; i += 1) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const kind = kinds[i % kinds.length]!;
    const staggerX = (row % 2 === 0 ? -0.1 : 0.12) + ((i * 37) % 11) * 0.014;
    const staggerZ = ((i * 53) % 13) * 0.015 - 0.08;

    specs.push({
      id: `prop-${i}-${kind}`,
      kind,
      position: [
        0.18 + col * 0.52 + staggerX,
        0.35 + row * 0.42 + (i % 3) * 0.14,
        -0.58 + (row % 3) * 0.56 + staggerZ,
      ],
      rotation: [(i % 5) * 0.18, (i % 7) * 0.42, ((i + 2) % 4) * 0.16],
    });
  }
  return specs;
}

export interface ComponentPropsProps {
  /** Strictly capped by tier (<=24 on High, <=10 on Medium) */
  maxProps: number;
  resetNonce: number;
}

/**
 * Scene 5 Dynamic Electronic Component Props
 *
 * Simple cuboid colliders (never trimesh on moving bodies), sleeping enabled,
 * shared geometries/materials disposed cleanly on unmount, deterministic reset & nudge.
 */
export function ComponentProps({ maxProps, resetNonce }: ComponentPropsProps) {
  const palette = React.useMemo(() => resolveScenePalette(), []);
  const bodyRefs = React.useRef<Array<RapierRigidBody | null>>([]);
  const nudgeNonce = useSceneStore((state) => state.nudgeNonce);
  const lastNudgeRef = React.useRef(nudgeNonce);

  const specs = React.useMemo(() => buildDeterministicPropSpecs(maxProps), [maxProps]);

  const shared = React.useMemo(() => {
    const icBodyGeo = new THREE.BoxGeometry(0.36, 0.09, 0.24);
    const icLeadGeo = new THREE.BoxGeometry(0.4, 0.025, 0.2);
    const capBodyGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.28, 16);
    const capTopGeo = new THREE.CylinderGeometry(0.095, 0.095, 0.02, 16);
    const resistorBodyGeo = new THREE.BoxGeometry(0.32, 0.08, 0.11);
    const resistorCapGeo = new THREE.BoxGeometry(0.06, 0.086, 0.118);
    const standoffGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.3, 6);

    const siliconMat = new THREE.MeshStandardMaterial({
      color: palette.siliconPackage,
      roughness: 0.6,
      metalness: 0.15,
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
    const ceramicMat = new THREE.MeshStandardMaterial({
      color: palette.cream400,
      roughness: 0.72,
      metalness: 0.08,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: palette.signal,
      roughness: 0.4,
      metalness: 0.18,
    });

    return {
      icBodyGeo,
      icLeadGeo,
      capBodyGeo,
      capTopGeo,
      resistorBodyGeo,
      resistorCapGeo,
      standoffGeo,
      siliconMat,
      metalMat,
      goldMat,
      ceramicMat,
      accentMat,
    };
  }, [palette]);

  React.useEffect(() => {
    return () => {
      shared.icBodyGeo.dispose();
      shared.icLeadGeo.dispose();
      shared.capBodyGeo.dispose();
      shared.capTopGeo.dispose();
      shared.resistorBodyGeo.dispose();
      shared.resistorCapGeo.dispose();
      shared.standoffGeo.dispose();
      shared.siliconMat.dispose();
      shared.metalMat.dispose();
      shared.goldMat.dispose();
      shared.ceramicMat.dispose();
      shared.accentMat.dispose();
    };
  }, [shared]);

  // Apply gentle deterministic hop impulse when user clicks "Nudge components"
  React.useEffect(() => {
    if (nudgeNonce === lastNudgeRef.current) return;
    lastNudgeRef.current = nudgeNonce;

    bodyRefs.current.forEach((body, idx) => {
      if (!body) return;
      const dirX = ((idx % 3) - 1) * 0.018;
      const dirZ = (Math.floor(idx / 3) % 2 === 0 ? 1 : -1) * 0.015;
      body.wakeUp();
      body.applyImpulse({ x: dirX, y: 0.065 + (idx % 4) * 0.01, z: dirZ }, true);
      body.applyTorqueImpulse({ x: 0.004, y: (idx % 2 === 0 ? 1 : -1) * 0.005, z: -0.003 }, true);
    });
  }, [nudgeNonce]);

  return (
    <group key={`marketplace-props-${resetNonce}`} name="scene5_component_props">
      {specs.map((spec, idx) => (
        <RigidBody
          key={spec.id}
          ref={(el) => {
            bodyRefs.current[idx] = el;
          }}
          type="dynamic"
          colliders="cuboid"
          canSleep
          position={[spec.position[0], spec.position[1], spec.position[2]]}
          rotation={[spec.rotation[0], spec.rotation[1], spec.rotation[2]]}
          linearDamping={0.45}
          angularDamping={0.55}
          restitution={0.26}
          friction={0.78}
        >
          {spec.kind === "ic-chip" ? (
            <group>
              <mesh geometry={shared.icBodyGeo} material={shared.siliconMat} castShadow />
              <mesh
                position={[0, -0.02, 0]}
                geometry={shared.icLeadGeo}
                material={shared.metalMat}
              />
            </group>
          ) : null}

          {spec.kind === "capacitor" ? (
            <group>
              <mesh geometry={shared.capBodyGeo} material={shared.siliconMat} castShadow />
              <mesh
                position={[0, 0.145, 0]}
                geometry={shared.capTopGeo}
                material={shared.metalMat}
              />
            </group>
          ) : null}

          {spec.kind === "resistor-pack" ? (
            <group>
              <mesh
                geometry={shared.resistorBodyGeo}
                material={idx === 2 ? shared.accentMat : shared.ceramicMat}
                castShadow
              />
              <mesh
                position={[-0.14, 0, 0]}
                geometry={shared.resistorCapGeo}
                material={shared.goldMat}
              />
              <mesh
                position={[0.14, 0, 0]}
                geometry={shared.resistorCapGeo}
                material={shared.goldMat}
              />
            </group>
          ) : null}

          {spec.kind === "brass-standoff" ? (
            <mesh geometry={shared.standoffGeo} material={shared.goldMat} castShadow />
          ) : null}
        </RigidBody>
      ))}
    </group>
  );
}
