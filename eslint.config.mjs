import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import boundaries from '@boundaries/eslint-plugin';

// eslint-config-next brings the React, Hooks, accessibility (jsx-a11y) and Next.js rules.
// Three of its plugins (eslint-plugin-react, eslint-plugin-import, eslint-plugin-jsx-a11y) still declare
// ESLint 9 at most, and ESLint 9 reached end of life on 2026-08-06. package.json overrides their ESLint peer
// so that they run on ESLint 10; they were checked to report their rules on ESLint 10.17.0.
// Remove the overrides once these plugins declare ESLint 10.

// Decision 0016: five layers under src/, each importing only the layers below it.
// The policies are an allow-list: a dependency that no policy allows is an error.
const layers = ['app', 'mdx', 'section', 'components', 'content', 'lib'];
const allow = (from, to) => ({
  from: { element: { type: from } },
  allow: [{ to: { element: { types: to } } }],
});

const architecture = {
  files: ['src/**/*.{ts,tsx}'],
  plugins: { boundaries },
  settings: {
    'boundaries/root-path': import.meta.dirname,
    'boundaries/include': ['src/**/*'],
    'boundaries/elements': [
      { type: 'app', pattern: 'src/app' },
      // The components an article may use (0024). Next.js requires this file at the root of src/.
      { type: 'mdx', pattern: 'src/mdx-components.tsx', mode: 'file' },
      // Each section is its own element, so a section cannot import another one.
      { type: 'section', pattern: 'src/sections/*' },
      { type: 'components', pattern: 'src/components' },
      { type: 'content', pattern: 'src/content' },
      { type: 'lib', pattern: 'src/lib' },
    ],
    'boundaries/files': [{ category: 'test', pattern: ['src/**/*.test.{ts,tsx}'] }],
    'boundaries/elements-single-match': true,
    'boundaries/legacy-templates': false,
    'boundaries/legacy-warnings': false,
  },
  rules: {
    'boundaries/dependencies': [
      'error',
      {
        default: 'disallow',
        message: '{{from.element.type}} may not import {{to.element.type}} (decision 0016)',
        policies: [
          allow('app', ['section', 'components', 'content', 'lib']),
          allow('mdx', ['components']),
          allow('section', ['components', 'content', 'lib']),
          allow('components', ['components', 'lib']),
          allow('content', ['lib']),
          allow('lib', ['lib']),
          // Tests may import any layer to build their fixtures.
          {
            from: { file: { categories: 'test' } },
            allow: [{ to: { element: { types: layers } } }],
          },
        ],
      },
    ],
    'boundaries/no-unknown-files': 'error',
    'import/no-cycle': ['error', { maxDepth: Infinity }],
    // Client code stays at the leaves: 'use client' only in src/components (decision 0016).
    'no-restricted-syntax': [
      'error',
      {
        selector: "Program > ExpressionStatement[directive='use client']",
        message: "'use client' is allowed only in src/components (decision 0016).",
      },
    ],
  },
};

const clientLeaves = {
  files: ['src/components/**/*.{ts,tsx}'],
  rules: { 'no-restricted-syntax': 'off' },
};

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  architecture,
  clientLeaves,
  globalIgnores([
    '.next/**',
    'out/**',
    'next-env.d.ts',
    'coverage/**',
    'research_notes/**',
    'playwright-report/**',
    'test-results/**',
  ]),
]);
