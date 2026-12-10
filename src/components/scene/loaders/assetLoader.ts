import { HERO_ASSET_CONFIG, isSafeSameOriginAssetPath } from "@/components/scene/scene.config";

/**
 * Same-Origin 3D Asset & Decoder Contract
 *
 * Security policy:
 * - All GLB/KTX2/Draco/Basis paths MUST be same-origin (/models/*, /decoders/*, /posters/*).
 * - External URLs, protocol-relative URLs, and path traversal sequences are rejected.
 * - When the artist supplies public/models/hero-board.glb per docs/design/ASSET_REQUIREMENTS.md,
 *   set HERO_ASSET_CONFIG.sourceMode = "glb" and this contract resolves the validated URL.
 */

export interface ResolvedHeroAsset {
  mode: "procedural-placeholder" | "glb";
  modelUrl: string | null;
  decoderBasePath: string;
}

export function resolveHeroAsset(isMobile: boolean): ResolvedHeroAsset {
  const decoderBasePath = isSafeSameOriginAssetPath(HERO_ASSET_CONFIG.decoderBasePath)
    ? HERO_ASSET_CONFIG.decoderBasePath
    : "/decoders/";

  if (HERO_ASSET_CONFIG.sourceMode === "procedural-placeholder") {
    return {
      mode: "procedural-placeholder",
      modelUrl: null,
      decoderBasePath,
    };
  }

  const candidate = isMobile ? HERO_ASSET_CONFIG.mobileGlbPath : HERO_ASSET_CONFIG.desktopGlbPath;

  if (!isSafeSameOriginAssetPath(candidate)) {
    return {
      mode: "procedural-placeholder",
      modelUrl: null,
      decoderBasePath,
    };
  }

  return {
    mode: "glb",
    modelUrl: candidate,
    decoderBasePath,
  };
}
