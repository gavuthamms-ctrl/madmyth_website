import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const TOKEN_VIOLATION_PATTERNS = [
  {
    regex: /#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/,
    message:
      "Hard-coded hex colour is prohibited outside tokens.css / public/brand/. Use design tokens.",
  },
  {
    regex: /\b(?:rgb|rgba|hsl|hsla)\s*\(/i,
    message: "Hard-coded rgb()/hsl() colour is prohibited outside tokens.css. Use design tokens.",
  },
  {
    regex: /\bshadow-(?!none\b)[a-z0-9-[\]]+/i,
    message: "Drop shadows for separation are prohibited (hairlines only). Remove shadow-*.",
  },
  {
    regex: /\b(?:backdrop-blur|blur)-(?!none\b)[a-z0-9-[\]]+/i,
    message:
      "Glassmorphism / backdrop-blur is prohibited. Use solid bg-overlay or hairline borders.",
  },
  {
    regex: /\b(?:bg-gradient-|bg-linear-)/i,
    message:
      "CSS gradients are prohibited in UI components (only subtle 3D scene vignette in Phase 4).",
  },
  {
    regex: /\btracking-\[[^\]]+\]/,
    message:
      "Arbitrary tracking-[...] values are prohibited. Use the .text-label (+0.08em) or type-scale utilities.",
  },
  {
    regex: /\brounded-\[[^\]]+\]/,
    message:
      "Arbitrary rounded-[...] values are prohibited. Use rounded-sm (4px), rounded-md (8px), or rounded-pill (999px).",
  },
  {
    regex: /\bfont-\[[^\]]+\]/,
    message: "Non-token font families are prohibited. Use font-sans or font-mono.",
  },
];

const madmythDesignPlugin = {
  rules: {
    "no-design-token-violations": {
      meta: {
        type: "problem",
        docs: {
          description:
            "Enforce MADMYTH design tokens: no hard-coded colors, shadows, blur/glassmorphism, gradients, arbitrary tracking/radii, or non-token fonts.",
        },
        schema: [],
      },
      create(context) {
        function inspectText(node, text) {
          if (typeof text !== "string" || text.trim().length === 0) return;
          for (const rule of TOKEN_VIOLATION_PATTERNS) {
            if (rule.regex.test(text)) {
              context.report({ node, message: rule.message });
            }
          }
        }

        return {
          Literal(node) {
            if (typeof node.value === "string") {
              inspectText(node, node.value);
            }
          },
          TemplateElement(node) {
            inspectText(node, node.value?.raw ?? "");
          },
        };
      },
    },
  },
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
    "coverage/**",
  ]),
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "react/no-danger": "error",
    },
  },
  {
    files: ["src/components/**/*.{ts,tsx}", "src/app/**/*.{ts,tsx}"],
    ignores: [
      "src/app/icon.tsx",
      "src/app/apple-icon.tsx",
      "src/app/opengraph-image.tsx",
      "src/app/manifest.ts",
    ],
    plugins: {
      madmyth: madmythDesignPlugin,
    },
    rules: {
      "madmyth/no-design-token-violations": "error",
    },
  },
  {
    files: ["src/components/**/*.{ts,tsx}", "src/hooks/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/lib/supabase/admin",
                "**/supabase/admin",
                "@/lib/env/env.server",
                "**/env.server",
              ],
              message:
                "Privileged server-only modules (Supabase admin client / server env) cannot be imported in components or hooks.",
            },
            {
              group: ["@/config/brand-tokens", "**/brand-tokens"],
              message:
                "brand-tokens.ts is reserved strictly for Next.js metadata/manifest/OG ImageResponse. Use Tailwind CSS design tokens in UI components.",
            },
          ],
        },
      ],
    },
  },
  {
    files: [
      "src/app/(shop)/**/*.{ts,tsx}",
      "src/app/(auth)/**/*.{ts,tsx}",
      "src/app/(account)/**/*.{ts,tsx}",
      "src/app/(admin)/**/*.{ts,tsx}",
      "src/features/**/*.{ts,tsx}",
      "src/lib/**/*.{ts,tsx}",
      "src/components/ui/**/*.{ts,tsx}",
      "src/components/layout/**/*.{ts,tsx}",
      "src/components/navigation/**/*.{ts,tsx}",
    ],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "three",
              message: "3D libraries may only be imported inside (marketing) or components/scene.",
            },
            {
              name: "@react-three/fiber",
              message: "3D libraries may only be imported inside (marketing) or components/scene.",
            },
            {
              name: "@react-three/drei",
              message: "3D libraries may only be imported inside (marketing) or components/scene.",
            },
            {
              name: "@react-three/rapier",
              message: "3D libraries may only be imported inside (marketing) or components/scene.",
            },
            {
              name: "gsap",
              message: "GSAP may only be imported inside (marketing) or components/scene.",
            },
            {
              name: "lenis",
              message: "Lenis may only be imported inside (marketing) or components/scene.",
            },
          ],
          patterns: [
            {
              group: ["@/components/scene/*", "**/components/scene/*"],
              message: "3D scene modules cannot be imported outside (marketing).",
            },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;
