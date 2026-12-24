import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTypescript,
  {
    ignores: ["archive/**", ".next/**", ".vercel/**", "next-env.d.ts", "scripts/**/*.cjs"]
  }
];

export default eslintConfig;
