// Git and GitHub (0030): issues, pull requests, checks and history.
import { domain, practice, proofs } from './placeholders';

export const git = {
  en: domain('git-github', 'Git and GitHub', [
    practice('Lorem ipsum dolor sit amet', proofs.merges, 4),
    practice('Consectetur adipiscing elit', proofs.checks, 3),
    practice('Sed do eiusmod tempor', proofs.issue, 2),
  ]),
  fr: domain('git-github', 'Git et GitHub', [
    practice('Lorem ipsum dolor sit amet', proofs.merges, 4),
    practice('Consectetur adipiscing elit', proofs.checks, 3),
    practice('Sed do eiusmod tempor', proofs.issue, 2),
  ]),
};
