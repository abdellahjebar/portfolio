// Security (0030): dependencies, scans and licences.
import { domain, practice, proofs } from './placeholders';

export const security = {
  en: domain('security', 'Security', [
    practice('Lorem ipsum dolor sit amet', proofs.dependencies, 4),
    practice('Consectetur adipiscing elit', proofs.checks, 4),
  ]),
  fr: domain('securite', 'Sécurité', [
    practice('Lorem ipsum dolor sit amet', proofs.dependencies, 4),
    practice('Consectetur adipiscing elit', proofs.checks, 4),
  ]),
};
