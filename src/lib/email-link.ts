// Address protection of decision 0021. The address is written in clear only in the content files, which the build
// reads; what the site serves holds it as HTML entities, with a fragment hidden inside its text. Harvesting robots
// that read the source find no address; readers, screen readers and copy get the address whole.

/** Every character as a numeric HTML entity. */
export function toEntities(text: string): string {
  return Array.from(text, (character) => `&#${character.codePointAt(0)};`).join('');
}

/** The fragment hidden inside the text: never shown, with or without styles, and skipped by screen readers. */
export const hiddenFragment = 'nospam.';

/**
 * The HTML of a `mailto:` link to an address, protected: the address, the link and its label as entities, with the
 * hidden fragment after the part before the first dot. The label gives screen readers the address whole.
 */
export function protectedEmailLink(address: string): string {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address))
    throw new Error(`Not an email address: ${address}`);
  const at = address.indexOf('@');
  const dot = address.slice(0, at).indexOf('.');
  const cut = dot > 0 ? dot : at;
  const text = `${toEntities(address.slice(0, cut))}<span hidden>${toEntities(hiddenFragment)}</span>${toEntities(address.slice(cut))}`;
  const encoded = toEntities(address);
  return `<a href="${toEntities('mailto:')}${encoded}" aria-label="${encoded}">${text}</a>`;
}
