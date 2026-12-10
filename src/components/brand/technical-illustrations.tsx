import * as React from "react";

import { cn } from "@/lib/utils";

export interface TechnicalSvgProps extends React.SVGAttributes<SVGSVGElement> {
  label?: string;
}

function getA11yProps(label?: string) {
  return label ? { role: "img" as const, "aria-label": label } : { "aria-hidden": true as const };
}

/**
 * 1. Schematic Fragment
 * Minimal pull-up resistor, decoupling capacitor, and MCU I/O rail node in 1px hairline strokes.
 */
export function SchematicFragment({ label, className, ...props }: TechnicalSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 120"
      fill="none"
      focusable="false"
      className={cn("text-cream-400", className)}
      {...getA11yProps(label)}
      {...props}
    >
      {/* 3V3 Rail */}
      <line x1="20" y1="20" x2="108" y2="20" stroke="currentColor" strokeWidth="1" />
      <circle cx="20" cy="20" r="2.5" stroke="currentColor" strokeWidth="1" />
      {/* Pull-up Resistor R1 */}
      <line x1="64" y1="20" x2="64" y2="34" stroke="currentColor" strokeWidth="1" />
      <rect x="58" y="34" width="12" height="26" stroke="currentColor" strokeWidth="1" />
      <line x1="64" y1="60" x2="64" y2="76" stroke="currentColor" strokeWidth="1" />
      {/* Signal Bus to MCU Pin */}
      <line x1="64" y1="76" x2="168" y2="76" stroke="currentColor" strokeWidth="1" />
      <circle cx="64" cy="76" r="2.5" fill="currentColor" />
      {/* Decoupling Capacitor C1 */}
      <line x1="124" y1="76" x2="124" y2="88" stroke="currentColor" strokeWidth="1" />
      <line x1="114" y1="88" x2="134" y2="88" stroke="currentColor" strokeWidth="1" />
      <line x1="114" y1="94" x2="134" y2="94" stroke="currentColor" strokeWidth="1" />
      <line x1="124" y1="94" x2="124" y2="106" stroke="currentColor" strokeWidth="1" />
      {/* Ground Symbol */}
      <line x1="115" y1="106" x2="133" y2="106" stroke="currentColor" strokeWidth="1" />
      <line x1="118.5" y1="110" x2="129.5" y2="110" stroke="currentColor" strokeWidth="1" />
      <line x1="122" y1="114" x2="126" y2="114" stroke="currentColor" strokeWidth="1" />
      {/* MCU Block Edge + Highlighted Pin */}
      <rect x="168" y="28" width="52" height="68" stroke="currentColor" strokeWidth="1" />
      <line x1="158" y1="48" x2="168" y2="48" stroke="currentColor" strokeWidth="1" />
      <line x1="158" y1="62" x2="168" y2="62" stroke="currentColor" strokeWidth="1" />
      <circle cx="168" cy="76" r="3" className="fill-signal" />
    </svg>
  );
}

/**
 * 2. Signal Waveform
 * Oscilloscope PWM + clock timing trace over subtle time-division grid ticks.
 */
export function SignalWaveform({ label, className, ...props }: TechnicalSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 280 96"
      fill="none"
      focusable="false"
      className={cn("text-cream-400", className)}
      {...getA11yProps(label)}
      {...props}
    >
      {/* Baseline & horizontal reference divisions */}
      <line
        x1="8"
        y1="48"
        x2="272"
        y2="48"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="1"
      />
      <line
        x1="8"
        y1="20"
        x2="272"
        y2="20"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <line
        x1="8"
        y1="76"
        x2="272"
        y2="76"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      {/* Vertical time ticks */}
      {[40, 80, 120, 160, 200, 240].map((x) => (
        <line
          key={x}
          x1={x}
          y1="44"
          x2={x}
          y2="52"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      ))}
      {/* Digital PWM square wave */}
      <path
        d="M8 72H32V24H68V72H104V24H156V72H184V24H228V72H272"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {/* Rising-edge trigger marker (single signal accent point) */}
      <line
        x1="104"
        y1="12"
        x2="104"
        y2="84"
        className="stroke-signal"
        strokeOpacity="0.55"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      <circle cx="104" cy="24" r="3" className="fill-signal" />
    </svg>
  );
}

/**
 * 3. Leader-Line Callout
 * Exploded-view annotation connector: origin pad, 45-degree elbow, horizontal leader, mono spec label.
 */
export interface LeaderCalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  code: string;
  caption: string;
  accent?: boolean;
}

export function LeaderCallout({
  code,
  caption,
  accent = false,
  className,
  ...props
}: LeaderCalloutProps) {
  return (
    <div className={cn("inline-flex items-start gap-2.5", className)} {...props}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 28"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="mt-1 h-7 w-16 shrink-0 text-cream-400"
      >
        <circle cx="5" cy="23" r="3" className={accent ? "fill-signal" : "fill-cream-400"} />
        <polyline points="7,21 21,7 64,7" stroke="currentColor" strokeWidth="1" fill="none" />
      </svg>
      <div className="min-w-0">
        <p className="font-mono text-xs font-medium tracking-wider text-cream-50 uppercase">
          {code}
        </p>
        <p className="text-xs text-cream-400">{caption}</p>
      </div>
    </div>
  );
}

/**
 * 4. Board Outline (Original ESP32-class Dev Board Orthographic Linework)
 * Depicts the 6 named hero sub-parts: pcb, mcu, antenna, headers, sensor, battery.
 */
export function BoardOutline({ label, className, ...props }: TechnicalSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 180"
      fill="none"
      focusable="false"
      className={cn("text-cream-400", className)}
      {...getA11yProps(label)}
      {...props}
    >
      {/* pcb: chamfered outer board silhouette + 4 mounting holes */}
      <g data-part="pcb">
        <path
          d="M28 24H292L300 32V148L292 156H28L20 148V32L28 24Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="32" cy="36" r="4" stroke="currentColor" strokeWidth="1" />
        <circle cx="288" cy="36" r="4" stroke="currentColor" strokeWidth="1" />
        <circle cx="32" cy="144" r="4" stroke="currentColor" strokeWidth="1" />
        <circle cx="288" cy="144" r="4" stroke="currentColor" strokeWidth="1" />
        {/* USB-C edge connector */}
        <rect x="14" y="74" width="14" height="32" rx="2" stroke="currentColor" strokeWidth="1" />
      </g>

      {/* headers: dual 12-pin 2.54mm top & bottom header banks */}
      <g data-part="headers">
        {Array.from({ length: 12 }).map((_, i) => {
          const x = 60 + i * 16;
          return (
            <React.Fragment key={i}>
              <rect x={x} y="32" width="8" height="8" stroke="currentColor" strokeWidth="1" />
              <circle cx={x + 4} cy="36" r="1.5" fill="currentColor" />
              <rect x={x} y="140" width="8" height="8" stroke="currentColor" strokeWidth="1" />
              <circle cx={x + 4} cy="144" r="1.5" fill="currentColor" />
            </React.Fragment>
          );
        })}
      </g>

      {/* mcu: centered RF-shielded ESP32-class module */}
      <g data-part="mcu">
        <rect x="120" y="58" width="72" height="64" stroke="currentColor" strokeWidth="1" />
        <rect
          x="128"
          y="66"
          width="56"
          height="48"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <circle cx="133" cy="71" r="2" className="fill-signal" />
      </g>

      {/* antenna: PCB meander RF trace keepout at right edge */}
      <g data-part="antenna">
        <rect
          x="248"
          y="58"
          width="36"
          height="64"
          stroke="currentColor"
          strokeOpacity="0.4"
          strokeDasharray="3 3"
          strokeWidth="1"
        />
        <path d="M254 114V68H262V106H270V68H278V114" stroke="currentColor" strokeWidth="1.25" />
      </g>

      {/* sensor: onboard IMU/environmental QFN package */}
      <g data-part="sensor">
        <rect x="206" y="64" width="26" height="26" stroke="currentColor" strokeWidth="1" />
        <circle cx="219" cy="77" r="4" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
      </g>

      {/* battery: 2-pin JST LiPo connector footprint */}
      <g data-part="battery">
        <rect x="52" y="66" width="38" height="48" stroke="currentColor" strokeWidth="1" />
        <line x1="62" y1="80" x2="80" y2="80" stroke="currentColor" strokeWidth="1" />
        <line x1="62" y1="100" x2="80" y2="100" stroke="currentColor" strokeWidth="1" />
      </g>
    </svg>
  );
}

/**
 * 5. Technical Grid Pattern
 * 1px hairline lines every 64px at 5% opacity (design spec: 4-6% opacity).
 */
export function TechnicalGridPattern({ className, ...props }: TechnicalSvgProps) {
  const patternId = React.useId();

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none h-full w-full text-cream-50", className)}
      {...props}
    >
      <defs>
        <pattern id={patternId} width="64" height="64" patternUnits="userSpaceOnUse">
          <path
            d="M 64 0 L 0 0 0 64"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.05"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
