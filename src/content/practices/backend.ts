// Backend and data (0030): services, storage and the evidence they keep.
import { domain, practice, proofs } from './placeholders';

export const backend = {
  en: domain('backend-data', 'Backend and data', [
    practice('Lorem ipsum dolor sit amet', proofs.paraphe, 3),
    practice('Consectetur adipiscing elit', proofs.paraphe, 4),
  ]),
  fr: domain('backend-donnees', 'Backend et données', [
    practice('Lorem ipsum dolor sit amet', proofs.paraphe, 3),
    practice('Consectetur adipiscing elit', proofs.paraphe, 4),
  ]),
};
