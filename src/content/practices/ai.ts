// Working with AI (0030): how the owner works with AI tools.
import { domain, practice } from './placeholders';

export const ai = {
  en: domain('ai', 'Working with AI', [
    practice('Lorem ipsum dolor sit amet', undefined, 1),
    practice('Consectetur adipiscing elit', undefined, 2),
  ]),
  fr: domain('ia', "Travailler avec l'IA", [
    practice('Lorem ipsum dolor sit amet', undefined, 1),
    practice('Consectetur adipiscing elit', undefined, 2),
  ]),
};
