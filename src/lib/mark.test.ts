// @vitest-environment node
import { letters } from '../../scripts/identity.mjs';
import { markLetters } from './mark';

describe('the letters of the mark', () => {
  it('are the ones the icons are made from', () => {
    expect(markLetters).toBe(letters);
  });
});
