import { describe, expect, it } from 'vitest';
import { published } from './drafts';

const entries = [
  { id: 'a', draft: true },
  { id: 'b', draft: false },
  { id: 'c', draft: undefined },
];
const isDraft = (entry: (typeof entries)[number]) => entry.draft === true;

describe('published', () => {
  it('leaves drafts out of the published build', () => {
    expect(published(entries, isDraft, false).map((e) => e.id)).toEqual(['b', 'c']);
  });

  it('keeps every entry in the build with drafts', () => {
    expect(published(entries, isDraft, true).map((e) => e.id)).toEqual(['a', 'b', 'c']);
  });

  it('gives an empty list when every entry is a draft', () => {
    expect(published([{ id: 'a', draft: true }], (e) => e.draft, false)).toEqual([]);
  });
});
