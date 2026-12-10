import { ImageResponse } from "next/og";

import { BRAND_META_TOKENS } from "@/config/brand-tokens";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: BRAND_META_TOKENS.ink950,
        borderRadius: 6,
        border: `1px solid ${BRAND_META_TOKENS.line}`,
      }}
    >
      <svg width="24" height="24" viewBox="0 0 48 48" fill="none">
        <path
          d="M6 40V11.5L11.5 6H15L24 19.5L33 6H36.5L42 11.5V40H35.5V16.8L25.6 31.2H22.4L12.5 16.8V40H6Z"
          fill={BRAND_META_TOKENS.cream50}
        />
        <rect x="21.5" y="35" width="5" height="5" rx="1" fill={BRAND_META_TOKENS.signal} />
      </svg>
    </div>,
    { ...size },
  );
}
