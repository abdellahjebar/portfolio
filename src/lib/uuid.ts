// A name-based UUID (RFC 9562, version 5): the same name always gives the same identifier. Feed entries use it, so
// an article keeps its identity when its address changes (0024).
import { createHash } from 'node:crypto';

/** The namespace of this site's identifiers: a fixed random UUID, never to be changed. */
export const siteNamespace = '3b1f9a52-7c4e-4d2a-9f63-1e8b5d0c2a47';

export function uuidV5(name: string, namespace: string = siteNamespace): string {
  const bytes = Buffer.from(namespace.replace(/-/g, ''), 'hex');
  const hash = createHash('sha1').update(bytes).update(name, 'utf8').digest();
  hash[6] = ((hash[6] ?? 0) & 0x0f) | 0x50;
  hash[8] = ((hash[8] ?? 0) & 0x3f) | 0x80;
  const hex = hash.subarray(0, 16).toString('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
