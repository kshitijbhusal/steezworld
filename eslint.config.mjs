import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Vendored registry code (Animate UI / shadcn), copied in as-is via the shadcn CLI.
    // Its upstream patterns trip the React Compiler lint rules; keep it unmodified so it
    // can be re-pulled from the registry.
    files: ["src/components/animate-ui/**", "src/components/ui/**"],
    rules: {
      "react-hooks/refs": "off",
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/static-components": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
