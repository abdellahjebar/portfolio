import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src/', import.meta.url)) } },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    // The checks read the content as written, drafts included (decision 0032); what a published build leaves out is
    // tested on its own.
    env: { PORTFOLIO_DRAFTS: '1' },
    include: ['**/*.test.{ts,tsx}'],
    exclude: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'research_notes/**',
      'playwright-report/**',
      'test-results/**',
    ],
  },
});
