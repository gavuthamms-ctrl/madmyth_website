import * as THREE from "three";

/**
 * Custom GLSL Fresnel rim-glow extension for the SINGLE signal-orange accent part
 * on the hero development board. Extends MeshStandardMaterial via onBeforeCompile
 * so it retains full PBR lighting, reflections, and shadows without falling back
 * to an unlit ShaderMaterial.
 */
export function createAccentEdgeMaterial(
  signalColor: string,
  hoverColor: string,
): {
  material: THREE.MeshStandardMaterial;
  setGlowIntensity: (intensity: number) => void;
} {
  const glowUniform = { value: 1.0 };
  const rimColor = new THREE.Color(hoverColor);

  const material = new THREE.MeshStandardMaterial({
    color: new THREE.Color(signalColor),
    emissive: new THREE.Color(signalColor),
    emissiveIntensity: 0.28,
    roughness: 0.34,
    metalness: 0.14,
  });

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uAccentGlow = glowUniform;
    shader.uniforms.uRimColor = { value: rimColor };

    shader.fragmentShader =
      "uniform float uAccentGlow;\nuniform vec3 uRimColor;\n" + shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <emissivemap_fragment>",
      `
      #include <emissivemap_fragment>
      vec3 mmViewDir = normalize(vViewPosition);
      float mmFresnel = pow(1.0 - clamp(abs(dot(normal, mmViewDir)), 0.0, 1.0), 2.6);
      totalEmissiveRadiance += uRimColor * mmFresnel * (0.65 * uAccentGlow);
      `,
    );
  };

  material.customProgramCacheKey = () => "madmyth-accent-edge-v1";

  return {
    material,
    setGlowIntensity: (intensity: number) => {
      glowUniform.value = intensity;
      material.emissiveIntensity = 0.18 + intensity * 0.26;
    },
  };
}
