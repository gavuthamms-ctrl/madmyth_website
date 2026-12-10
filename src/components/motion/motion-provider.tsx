"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";

export interface MotionProviderProps {
  children: React.ReactNode;
  /** Override for dev showcase reduced-motion testing; defaults to "user" in production. */
  reducedMotion?: "user" | "always" | "never";
}

/**
 * MADMYTH MotionConfig wrapper enforcing prefers-reduced-motion globally
 * for all Framer Motion UI micro-interactions.
 */
export function MotionProvider({ children, reducedMotion = "user" }: MotionProviderProps) {
  return <MotionConfig reducedMotion={reducedMotion}>{children}</MotionConfig>;
}
