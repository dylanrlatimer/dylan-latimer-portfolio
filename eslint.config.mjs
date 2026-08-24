import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
  {
    files: ["src/card-kit/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/features/*", "@/common/*", "@/lib/*", "@/app/*"],
              message: "card-kit must not import from outside card-kit/.",
            },
            {
              group: ["next/image", "next/link", "next/navigation"],
              message: "card-kit cards must stay framework-portable — use plain HTML elements.",
            },
          ],
        },
      ],
    },
  },
];

export default eslintConfig;
