import * as React from "react";

import { cn } from "@/lib/utils";

export type LogoVariant = "primary" | "inverse" | "mono" | "accent";
export type LogoKind = "wordmark" | "mark" | "lockup";
export type LogoSize = "sm" | "md" | "lg";

export interface LogoProps extends React.SVGAttributes<SVGSVGElement> {
  /** Colour variant aligned with MADMYTH surface tokens. */
  variant?: LogoVariant;
  /** Render the wordmark, compact "M" monogram, or mark + wordmark lockup. */
  kind?: LogoKind;
  /** Tokenized size presets respecting minimum-size brand guidelines. */
  size?: LogoSize;
  /** Accessible name. Pass empty string when nested inside a labelled link to avoid duplicate announcements. */
  label?: string;
}

const WORDMARK_SIZES: Record<LogoSize, string> = {
  sm: "h-5 w-auto",
  md: "h-6 w-auto",
  lg: "h-8 w-auto",
};

const MARK_SIZES: Record<LogoSize, string> = {
  sm: "size-6",
  md: "size-8",
  lg: "size-11",
};

const LOCKUP_SIZES: Record<LogoSize, string> = {
  sm: "h-6 w-auto",
  md: "h-7 w-auto",
  lg: "h-9 w-auto",
};

const PRIMARY_INK: Record<LogoVariant, string> = {
  primary: "text-cream-50",
  inverse: "text-ink-950",
  mono: "text-current",
  accent: "text-cream-50",
};

const ACCENT_INK: Record<LogoVariant, string> = {
  primary: "text-cream-50",
  inverse: "text-ink-950",
  mono: "text-current",
  accent: "text-signal",
};

const MARK_PATH =
  "M6 40V11.5L11.5 6H15L24 19.5L33 6H36.5L42 11.5V40H35.5V16.8L25.6 31.2H22.4L12.5 16.8V40H6Z";

const WORDMARK_PATHS = [
  "M4 34V8.5L6.5 6H9.8L17.5 18.2L25.2 6H28.5L31 8.5V34H26.4V14.2L18.8 25.8H16.2L8.6 14.2V34H4Z",
  "M36.5 34L47.2 6H52.3L63 34H58L55.5 27.2H44L41.5 34H36.5ZM45.6 22.9H53.9L49.75 11.4L45.6 22.9Z",
  "M68 34V6H78.8C86.7 6 91.5 10.7 91.5 20C91.5 29.3 86.7 34 78.8 34H68ZM72.7 29.7H78.5C83.7 29.7 86.7 26.6 86.7 20C86.7 13.4 83.7 10.3 78.5 10.3H72.7V29.7Z",
  "M98 34V8.5L100.5 6H103.8L111.5 18.2L119.2 6H122.5L125 8.5V34H120.4V14.2L112.8 25.8H110.2L102.6 14.2V34H98Z",
  "M139.2 34V22.6L129 6H134.4L141.6 18.2L148.8 6H154.2L144 22.6V34H139.2Z",
  "M167.2 34V10.4H157.5V6H181.6V10.4H171.9V34H167.2Z",
  "M187.5 34V6H192.2V17.7H206.3V6H211V34H206.3V22H192.2V34H187.5Z",
];

/**
 * MADMYTH Brand Logo (Server Component by default).
 * Hand-built geometric vectors using CSS token colour classes only.
 */
export function Logo({
  variant = "accent",
  kind = "wordmark",
  size = "md",
  label = "MADMYTH",
  className,
  ...props
}: LogoProps) {
  const isDecorative = label === "";
  const a11yProps = isDecorative
    ? { "aria-hidden": true as const }
    : { role: "img" as const, "aria-label": label };

  if (kind === "mark") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        fill="none"
        focusable="false"
        className={cn("shrink-0", MARK_SIZES[size], PRIMARY_INK[variant], className)}
        {...a11yProps}
        {...props}
      >
        <path d={MARK_PATH} fill="currentColor" />
        <rect
          x="21.5"
          y="35"
          width="5"
          height="5"
          rx="1"
          fill="currentColor"
          className={ACCENT_INK[variant]}
        />
      </svg>
    );
  }

  if (kind === "lockup") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 284 40"
        fill="none"
        focusable="false"
        className={cn("shrink-0", LOCKUP_SIZES[size], PRIMARY_INK[variant], className)}
        {...a11yProps}
        {...props}
      >
        <g transform="translate(0, 1) scale(0.79)">
          <path d={MARK_PATH} fill="currentColor" />
          <rect
            x="21.5"
            y="35"
            width="5"
            height="5"
            rx="1"
            fill="currentColor"
            className={ACCENT_INK[variant]}
          />
        </g>
        <line
          x1="48"
          y1="8"
          x2="48"
          y2="32"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <g transform="translate(58, 0)">
          {WORDMARK_PATHS.map((d, index) => (
            <path key={index} d={d} fill="currentColor" />
          ))}
        </g>
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 230 40"
      fill="none"
      focusable="false"
      className={cn("shrink-0", WORDMARK_SIZES[size], PRIMARY_INK[variant], className)}
      {...a11yProps}
      {...props}
    >
      {WORDMARK_PATHS.map((d, index) => (
        <path key={index} d={d} fill="currentColor" />
      ))}
      <rect
        x="219"
        y="29"
        width="5"
        height="5"
        rx="1"
        fill="currentColor"
        className={ACCENT_INK[variant]}
      />
    </svg>
  );
}
