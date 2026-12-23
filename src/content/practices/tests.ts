// Tests (0030): what is checked, where, and how often.
import { domain, practice, proofs } from './placeholders';

export const tests = {
  en: domain('tests', 'Tests', [
    practice('Lorem ipsum dolor sit amet', proofs.browsers, 3),
    practice('Consectetur adipiscing elit', proofs.checks, 3),
  ]),
  fr: domain('tests', 'Tests', [
    practice('Lorem ipsum dolor sit amet', proofs.browsers, 3),
    practice('Consectetur adipiscing elit', proofs.checks, 3),
  ]),
};
