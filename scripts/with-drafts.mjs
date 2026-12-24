// Runs a command with the drafts shown (decision 0032): `node scripts/with-drafts.mjs next build`. The same on every
// system, where `PORTFOLIO_DRAFTS=1 next build` works only in a POSIX shell.
import { spawnSync } from 'node:child_process';

const [command, ...args] = process.argv.slice(2);
if (!command) {
  console.error('Usage: node scripts/with-drafts.mjs <command> [arguments]');
  process.exit(2);
}
const result = spawnSync(command, args, {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: { ...process.env, PORTFOLIO_DRAFTS: '1' },
});
process.exit(result.status ?? 1);
