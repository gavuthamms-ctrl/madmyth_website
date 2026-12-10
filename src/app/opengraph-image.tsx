import { ImageResponse } from "next/og";

import { BRAND_META_TOKENS } from "@/config/brand-tokens";

export const alt = "MADMYTH — Imagine. Customize. Build.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        backgroundColor: BRAND_META_TOKENS.ink950,
        color: BRAND_META_TOKENS.cream50,
        border: `1px solid ${BRAND_META_TOKENS.line}`,
        position: "relative",
      }}
    >
      {/* Top bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${BRAND_META_TOKENS.line}`,
          paddingBottom: 24,
        }}
      >
        <svg width="260" height="44" viewBox="0 0 230 40" fill="none">
          <path
            d="M4 34V8.5L6.5 6H9.8L17.5 18.2L25.2 6H28.5L31 8.5V34H26.4V14.2L18.8 25.8H16.2L8.6 14.2V34H4Z"
            fill={BRAND_META_TOKENS.cream50}
          />
          <path
            d="M36.5 34L47.2 6H52.3L63 34H58L55.5 27.2H44L41.5 34H36.5ZM45.6 22.9H53.9L49.75 11.4L45.6 22.9Z"
            fill={BRAND_META_TOKENS.cream50}
          />
          <path
            d="M68 34V6H78.8C86.7 6 91.5 10.7 91.5 20C91.5 29.3 86.7 34 78.8 34H68ZM72.7 29.7H78.5C83.7 29.7 86.7 26.6 86.7 20C86.7 13.4 83.7 10.3 78.5 10.3H72.7V29.7Z"
            fill={BRAND_META_TOKENS.cream50}
          />
          <path
            d="M98 34V8.5L100.5 6H103.8L111.5 18.2L119.2 6H122.5L125 8.5V34H120.4V14.2L112.8 25.8H110.2L102.6 14.2V34H98Z"
            fill={BRAND_META_TOKENS.cream50}
          />
          <path
            d="M139.2 34V22.6L129 6H134.4L141.6 18.2L148.8 6H154.2L144 22.6V34H139.2Z"
            fill={BRAND_META_TOKENS.cream50}
          />
          <path
            d="M167.2 34V10.4H157.5V6H181.6V10.4H171.9V34H167.2Z"
            fill={BRAND_META_TOKENS.cream50}
          />
          <path
            d="M187.5 34V6H192.2V17.7H206.3V6H211V34H206.3V22H192.2V34H187.5Z"
            fill={BRAND_META_TOKENS.cream50}
          />
          <rect x="219" y="29" width="5" height="5" rx="1" fill={BRAND_META_TOKENS.signal} />
        </svg>

        <div
          style={{
            fontSize: 16,
            letterSpacing: "0.08em",
            color: BRAND_META_TOKENS.cream400,
            textTransform: "uppercase",
          }}
        >
          INDIA · HARDWARE &amp; PROJECTS
        </div>
      </div>

      {/* Center split: Editorial statement + original ESP32-class board technical linework */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 48,
          flex: 1,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 580, gap: 20 }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: BRAND_META_TOKENS.cream50,
            }}
          >
            Imagine. Customize. Build.
          </div>
          <div
            style={{
              fontSize: 22,
              lineHeight: 1.45,
              color: BRAND_META_TOKENS.cream400,
            }}
          >
            Ready-made engineering projects, verified components, and custom hardware builds for
            students and makers across India.
          </div>
        </div>

        {/* Original board outline SVG */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 420,
            height: 260,
            border: `1px solid ${BRAND_META_TOKENS.line}`,
            borderRadius: 8,
            backgroundColor: BRAND_META_TOKENS.ink900,
          }}
        >
          <svg width="360" height="202" viewBox="0 0 320 180" fill="none">
            <path
              d="M28 24H292L300 32V148L292 156H28L20 148V32L28 24Z"
              stroke={BRAND_META_TOKENS.cream400}
              strokeWidth="1.2"
            />
            <circle cx="32" cy="36" r="4" stroke={BRAND_META_TOKENS.cream400} strokeWidth="1" />
            <circle cx="288" cy="36" r="4" stroke={BRAND_META_TOKENS.cream400} strokeWidth="1" />
            <circle cx="32" cy="144" r="4" stroke={BRAND_META_TOKENS.cream400} strokeWidth="1" />
            <circle cx="288" cy="144" r="4" stroke={BRAND_META_TOKENS.cream400} strokeWidth="1" />
            <rect
              x="14"
              y="74"
              width="14"
              height="32"
              rx="2"
              stroke={BRAND_META_TOKENS.cream400}
              strokeWidth="1"
            />
            <rect
              x="120"
              y="58"
              width="72"
              height="64"
              stroke={BRAND_META_TOKENS.cream50}
              strokeWidth="1.2"
            />
            <rect
              x="128"
              y="66"
              width="56"
              height="48"
              stroke={BRAND_META_TOKENS.line}
              strokeWidth="1"
            />
            <circle cx="133" cy="71" r="2.5" fill={BRAND_META_TOKENS.signal} />
            <rect
              x="248"
              y="58"
              width="36"
              height="64"
              stroke={BRAND_META_TOKENS.line}
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            <path
              d="M254 114V68H262V106H270V68H278V114"
              stroke={BRAND_META_TOKENS.cream400}
              strokeWidth="1.25"
            />
            <rect
              x="206"
              y="64"
              width="26"
              height="26"
              stroke={BRAND_META_TOKENS.cream400}
              strokeWidth="1"
            />
            <rect
              x="52"
              y="66"
              width="38"
              height="48"
              stroke={BRAND_META_TOKENS.cream400}
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>

      {/* Footer metadata strip */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: `1px solid ${BRAND_META_TOKENS.line}`,
          paddingTop: 20,
          fontSize: 15,
          color: BRAND_META_TOKENS.cream400,
        }}
      >
        <span>madmyth.in</span>
        <span>PROJECTS · COMPONENTS · CUSTOM BUILDS</span>
      </div>
    </div>,
    { ...size },
  );
}
