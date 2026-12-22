import { describe, expect, it } from 'vitest';
import { hiddenFragment, protectedEmailLink, toEntities } from '@/lib/email-link';

const address = 'abdellah.jebar.st@gmail.com';

/** What a browser makes of the entities. */
const decode = (html: string) =>
  html.replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)));

describe('toEntities', () => {
  it('writes every character as an entity', () => {
    expect(toEntities('a@b')).toBe('&#97;&#64;&#98;');
    expect(decode(toEntities(address))).toBe(address);
  });
});

describe('protectedEmailLink', () => {
  const html = protectedEmailLink(address);

  it('never holds the address, nor any part of it, in clear', () => {
    expect(html).not.toContain(address);
    expect(html).not.toMatch(/abdellah|gmail|mailto/);
  });

  it('links to the address and labels it whole', () => {
    expect(decode(html)).toContain(`href="mailto:${address}"`);
    expect(decode(html)).toContain(`aria-label="${address}"`);
  });

  it('shows the address with the fragment hidden after the first part', () => {
    expect(decode(html)).toContain(
      `>abdellah<span hidden>${hiddenFragment}</span>.jebar.st@gmail.com</a>`,
    );
  });

  it('cuts at the @ when the first part has no dot', () => {
    expect(decode(protectedEmailLink('me@example.org'))).toContain(
      `>me<span hidden>${hiddenFragment}</span>@example.org</a>`,
    );
  });

  it('refuses what is not an address', () => {
    expect(() => protectedEmailLink('not an address')).toThrow();
  });
});
