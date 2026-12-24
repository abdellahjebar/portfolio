// Browser tests (decision 0019): Playwright Test on the built site, served from out/ by scripts/serve-out.mjs.
// Run `npm run build` first. Three engines on a computer screen, two on a phone screen. Two builds are tested
// (decision 0032): the published one, then, with `npm run build:drafts` and `npm run test:browser:drafts`, the one with
// the drafts, where the pages that need content (articles, projects, lists, Practices, the peek) are checked.
import { defineConfig, devices } from '@playwright/test';

const port = 4173;
const ci = Boolean(process.env.CI);
const drafts = process.env.PORTFOLIO_DRAFTS === '1';
// The specs that need published entries: they run on the build with drafts only.
const content = [
  '**/article.spec.ts',
  '**/project.spec.ts',
  '**/lists.spec.ts',
  '**/practices.spec.ts',
];

export default defineConfig({
  testDir: 'e2e',
  testMatch: drafts ? [...content, '**/home.spec.ts'] : '**/*.spec.ts',
  testIgnore: drafts ? [] : content,
  fullyParallel: true,
  forbidOnly: ci,
  // No retries: a test that passes on its second try hides a real problem (0019, trustworthy).
  retries: 0,
  reporter: ci
    ? [['github'], ['html', { open: 'never' }]]
    : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'phone-chromium', use: { ...devices['Pixel 7'] } },
    { name: 'phone-webkit', use: { ...devices['iPhone 15'] } },
  ],
  webServer: {
    command: `node scripts/serve-out.mjs ${port}`,
    url: `http://127.0.0.1:${port}/fr/`,
    reuseExistingServer: !ci,
  },
});
