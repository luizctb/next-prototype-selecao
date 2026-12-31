import nextVitals from "eslint-config-next/core-web-vitals";
import storybook from "eslint-plugin-storybook";

const eslintConfig = [
  ...nextVitals,
  ...storybook.configs["flat/recommended"],
  {
    ignores: [".next/**", "out/**", "build/**", "storybook-static/**", "next-env.d.ts"],
  },
];

export default eslintConfig;
