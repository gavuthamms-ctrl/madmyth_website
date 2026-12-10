/**
 * Non-sensitive client preference for "Reduce 3D" accessibility/performance control.
 *
 * ARCHITECTURAL BOUNDARY:
 * Kept strictly outside src/components/scene/** with zero 3D/WebGL dependencies so
 * shared layout chrome (Footer) can toggle Reduce 3D without pulling any 3D code
 * into shop, auth, account, or admin bundles.
 */

export const REDUCE_3D_STORAGE_KEY = "madmyth:reduce-3d";
export const REDUCE_3D_CHANGE_EVENT = "madmyth:reduce-3d-change";

export function readReduce3dPreference(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(REDUCE_3D_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function writeReduce3dPreference(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    if (enabled) {
      window.localStorage.setItem(REDUCE_3D_STORAGE_KEY, "1");
    } else {
      window.localStorage.removeItem(REDUCE_3D_STORAGE_KEY);
    }
    window.dispatchEvent(new CustomEvent(REDUCE_3D_CHANGE_EVENT, { detail: enabled }));
  } catch {
    // Ignore storage quota or private-browsing errors cleanly.
  }
}

export function subscribeReduce3dPreference(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => onStoreChange();
  window.addEventListener(REDUCE_3D_CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(REDUCE_3D_CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
