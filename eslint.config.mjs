import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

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
