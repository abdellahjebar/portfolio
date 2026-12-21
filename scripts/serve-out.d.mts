import type { Server } from 'node:http';

export type Resolved =
  { kind: 'file'; path: string } | { kind: 'redirect'; location: string } | { kind: 'not-found' };

export function resolveRequest(root: string, url: string): Resolved;
export function serveFolder(root: string): Server;
