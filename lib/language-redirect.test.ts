import { pickLocaleSource } from './language-redirect';

const pickLocale = new Function(`${pickLocaleSource}; return pickLocale;`)() as (
  languages: readonly string[],
) => string;

describe('pickLocale, the language choice of the root page', () => {
  it.each([
    [['fr-FR'], 'fr'],
    [['fr'], 'fr'],
    [['FR-ca'], 'fr'],
    [['en-GB'], 'en'],
    [['en'], 'en'],
    [['de-DE'], 'en'],
    [[], 'en'],
    [['de-DE', 'fr-FR', 'en-US'], 'fr'],
    [['de-DE', 'en-US', 'fr-FR'], 'en'],
    [['french'], 'en'],
  ])('%j gives %s', (languages, expected) => {
    expect(pickLocale(languages)).toBe(expected);
  });
});
