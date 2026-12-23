// UI and design (0030): interfaces, design tokens and accessibility.
import { domain, practice, proofs } from './placeholders';

export const ui = {
  en: domain('ui-design', 'UI and design', [
    practice('Lorem ipsum dolor sit amet', proofs.tokens, 3),
    practice('Consectetur adipiscing elit', proofs.browsers, 3),
  ]),
  fr: domain('ui-design', 'UI et design', [
    practice('Lorem ipsum dolor sit amet', proofs.tokens, 3),
    practice('Consectetur adipiscing elit', proofs.browsers, 3),
  ]),
};
