import * as React from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export type IconSize = "sm" | "md" | "lg";

export interface IconProps extends Omit<React.SVGAttributes<SVGSVGElement>, "children"> {
  /** Lucide icon component. */
  icon: LucideIcon;
  /** Standard MADMYTH icon scale: md = 20px, lg = 24px, sm = 16px (compact status chips only). */
  size?: IconSize;
  /** Accessible label for standalone meaningful icons. Omit for decorative/paired icons. */
  label?: string;
}

const ICON_SIZES: Record<IconSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
};

/**
 * MADMYTH Icon Wrapper
 * Enforces Lucide 1.5px stroke weight, 20/24px standard sizing, and accessible semantics.
 */
export function Icon({ icon: IconComponent, size = "md", label, className, ...props }: IconProps) {
  const isDecorative = !label;

  return (
    <IconComponent
      size={ICON_SIZES[size]}
      strokeWidth={1.5}
      focusable="false"
      aria-hidden={isDecorative ? true : undefined}
      role={isDecorative ? undefined : "img"}
      aria-label={label}
      className={cn("shrink-0", className)}
      {...props}
    />
  );
}
