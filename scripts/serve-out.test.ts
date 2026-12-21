// @vitest-environment node
// Checks the static server of the browser tests: folders, redirects, 404 and paths that try to leave the folder.
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { resolveRequest, serveFolder } from './serve-out.mjs';

// A private temporary folder holds the served folder and, beside it, a file the server must never reach.
let outside: string;
let root: string;

beforeAll(() => {
  outside = mkdtempSync(join(tmpdir(), 'serve-out-'));
  root = join(outside, 'out');
  mkdirSync(root);
  mkdirSync(join(root, 'fr'));
  mkdirSync(join(root, 'empty'));
  writeFileSync(join(root, 'index.html'), '<p>root</p>');
  writeFileSync(join(root, '404.html'), '<p>missing</p>');
  writeFileSync(join(root, 'fr', 'index.html'), '<p>fr</p>');
  writeFileSync(join(root, 'site.css'), 'p{}');
  writeFileSync(join(outside, 'serve-out-secret.txt'), 'secret');
  // A prefetch segment as a build on Windows writes it (Next.js issue #85374).
  mkdirSync(join(root, 'fr', '__next.$d$lang', '$d$page'), { recursive: true });
  writeFileSync(join(root, 'fr', '__next.$d$lang', '$d$page', '__PAGE__.txt'), 'segment');
});

afterAll(() => {
  rmSync(outside, { recursive: true, force: true });
});

describe('resolveRequest', () => {
  it('answers a folder with its index.html', () => {
    expect(resolveRequest(root, '/')).toEqual({ kind: 'file', path: join(root, 'index.html') });
    expect(resolveRequest(root, '/fr/')).toEqual({
      kind: 'file',
      path: join(root, 'fr', 'index.html'),
    });
  });

  it('adds the final slash to a folder, as the export expects', () => {
    expect(resolveRequest(root, '/fr')).toEqual({ kind: 'redirect', location: '/fr/' });
  });

  it('ignores the query string', () => {
    expect(resolveRequest(root, '/site.css?v=1')).toEqual({
      kind: 'file',
      path: join(root, 'site.css'),
    });
  });

  it('finds a prefetch segment written in nested folders under its flat name', () => {
    expect(resolveRequest(root, '/fr/__next.$d$lang.$d$page.__PAGE__.txt?_rsc=1')).toEqual({
      kind: 'file',
      path: join(root, 'fr', '__next.$d$lang', '$d$page', '__PAGE__.txt'),
    });
    expect(resolveRequest(root, '/fr/__next.$d$lang.nope.__PAGE__.txt')).toEqual({
      kind: 'not-found',
    });
    expect(resolveRequest(root, '/fr/__next.$d$lang...__PAGE__.txt')).toEqual({
      kind: 'not-found',
    });
  });

  it('finds nothing for an unknown path or a folder without index', () => {
    expect(resolveRequest(root, '/nope/')).toEqual({ kind: 'not-found' });
    expect(resolveRequest(root, '/empty/')).toEqual({ kind: 'not-found' });
  });

  it('never leaves the served folder', () => {
    for (const url of [
      '/../serve-out-secret.txt',
      '/%2e%2e/serve-out-secret.txt',
      '/fr/../../serve-out-secret.txt',
    ]) {
      expect(resolveRequest(root, url), url).toEqual({ kind: 'not-found' });
    }
  });

  it('finds nothing for a path it cannot decode', () => {
    expect(resolveRequest(root, '/%E0%A4%A')).toEqual({ kind: 'not-found' });
  });
});

describe('serveFolder', () => {
  let base = '';
  let running: ReturnType<typeof serveFolder>;

  beforeAll(async () => {
    running = serveFolder(root);
    await new Promise<void>((done) => running.listen(0, '127.0.0.1', done));
    base = `http://127.0.0.1:${(running.address() as AddressInfo).port}`;
  });

  afterAll(async () => {
    await new Promise((done) => running.close(done));
  });

  it('sends files with their type', async () => {
    const page = await fetch(`${base}/fr/`);
    expect(page.status).toBe(200);
    expect(page.headers.get('content-type')).toBe('text/html; charset=utf-8');
    expect(await page.text()).toBe('<p>fr</p>');
    const style = await fetch(`${base}/site.css`);
    expect(style.headers.get('content-type')).toBe('text/css; charset=utf-8');
  });

  it('redirects a folder without its final slash', async () => {
    const response = await fetch(`${base}/fr`, { redirect: 'manual' });
    expect(response.status).toBe(308);
    expect(response.headers.get('location')).toBe('/fr/');
  });

  it('answers an unknown path with 404.html and status 404', async () => {
    const response = await fetch(`${base}/nope/`);
    expect(response.status).toBe(404);
    expect(await response.text()).toBe('<p>missing</p>');
  });

  it('accepts only GET and HEAD', async () => {
    expect((await fetch(`${base}/`, { method: 'POST' })).status).toBe(405);
    expect((await fetch(`${base}/`, { method: 'HEAD' })).status).toBe(200);
  });
});
