import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

// eslint-config-next brings the React, Hooks, accessibility (jsx-a11y) and Next.js rules.
// Three of its plugins (eslint-plugin-react, eslint-plugin-import, eslint-plugin-jsx-a11y) still declare
// ESLint 9 at most, and ESLint 9 reached end of life on 2026-08-06. package.json overrides their ESLint peer
// so that they run on ESLint 10; they were checked to report their rules on ESLint 10.17.0.
// Remove the overrides once these plugins declare ESLint 10.
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts', 'coverage/**', 'research_notes/**']),
]);
