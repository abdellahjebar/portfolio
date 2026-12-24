export interface FontManifest {
  dir: string;
  fonts: { name: string; archive: string; entry: string; sha256: string }[];
}

export function sha256(buffer: Uint8Array): string;
export function readZipEntry(archive: Buffer, name: string): Buffer;
export function downloadArchive(url: string, pause?: number): Promise<Buffer>;
export function ensureFonts(
  manifest: FontManifest,
  root?: string,
  download?: (url: string) => Promise<Buffer>,
): Promise<{ name: string; status: 'present' | 'downloaded' }[]>;
