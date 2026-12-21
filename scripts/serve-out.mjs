// Serves the static export (`out/`) the way a static host does, for the browser tests (decision 0019).
// No dependency: Node's http module only. A folder answers with its index.html, a folder without its final
// slash is redirected to it (trailingSlash, decision 0012), an unknown path answers 404.html with status 404,
// and no path can leave the served folder.
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

const isFile = (path) => statSync(path, { throwIfNoEntry: false })?.isFile() ?? false;
const isFolder = (path) => statSync(path, { throwIfNoEntry: false })?.isDirectory() ?? false;

/**
 * What a request path leads to inside `root`: a file to send, a redirect, or not found.
 * @param {string} root
 * @param {string} url
 */
export function resolveRequest(root, url) {
  const base = resolve(root);
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(url, 'http://localhost').pathname);
  } catch {
    return { kind: 'not-found' };
  }
  const target = resolve(base, `.${pathname}`);
  if (target !== base && !target.startsWith(base + sep)) return { kind: 'not-found' };
  if (isFolder(target)) {
    if (!pathname.endsWith('/')) return { kind: 'redirect', location: `${pathname}/` };
    const index = join(target, 'index.html');
    return isFile(index) ? { kind: 'file', path: index } : { kind: 'not-found' };
  }
  return isFile(target) ? { kind: 'file', path: target } : { kind: 'not-found' };
}

/**
 * An HTTP server for the folder `root`.
 * @param {string} root
 */
export function serveFolder(root) {
  const notFound = join(resolve(root), '404.html');
  return createServer((request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { allow: 'GET, HEAD' }).end();
      return;
    }
    const found = resolveRequest(root, request.url ?? '/');
    if (found.kind === 'redirect') {
      response.writeHead(308, { location: found.location }).end();
      return;
    }
    const [status, path] = found.kind === 'file' ? [200, found.path] : [404, notFound];
    if (!isFile(path)) {
      response.writeHead(404, { 'content-type': TYPES['.txt'] }).end('Not found');
      return;
    }
    response.writeHead(status, {
      'content-type': TYPES[extname(path)] ?? 'application/octet-stream',
      'cache-control': 'no-store',
    });
    if (request.method === 'HEAD') response.end();
    else createReadStream(path).pipe(response);
  });
}

// Run directly: `node scripts/serve-out.mjs [port]` serves out/ on 127.0.0.1.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.argv[2] ?? 4173);
  serveFolder('out').listen(port, '127.0.0.1', () => {
    console.log(`Serving out/ on http://127.0.0.1:${port}/`);
  });
}
