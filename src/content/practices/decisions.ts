// Decisions (0030): how a choice is researched, compared and recorded. Holds the diagram of the way a decision becomes
// code (0029), with its real example.
import { domain, practice, proofs } from './placeholders';

export const decisions = {
  en: domain(
    'decisions',
    'Decisions',
    [
      practice('Lorem ipsum dolor sit amet', proofs.records, 1),
      practice('Consectetur adipiscing elit', proofs.issue, 2),
      practice('Sed do eiusmod tempor', proofs.records, 2),
    ],
    {
      diagram: {
        title: 'How a decision becomes code',
        description:
          'Eight steps in order: research, options, criteria and weights, test page, decision record, build, tests, merge. A failed test sends the work back to build.',
        caption:
          'How a decision becomes code, from research to merge. The real example: issue #107, pull request #108, issue #109, pull request #110.',
        steps: [
          { label: 'Research' },
          { label: 'Options' },
          { label: 'Criteria and weights' },
          { label: 'Test page' },
          { label: 'Decision record', ref: '#107 · #108' },
          { label: 'Build', ref: '#109 · #110' },
          { label: 'Tests' },
          { label: 'Merge' },
        ],
        accent: 4,
        back: {
          from: 6,
          to: 5,
          label: 'fails',
          text: 'If the tests fail, the work goes back to build.',
        },
      },
    },
  ),
  fr: domain(
    'decisions',
    'Décisions',
    [
      practice('Lorem ipsum dolor sit amet', proofs.records, 1),
      practice('Consectetur adipiscing elit', proofs.issue, 2),
      practice('Sed do eiusmod tempor', proofs.records, 2),
    ],
    {
      diagram: {
        title: 'Comment une décision devient du code',
        description:
          "Huit étapes dans l'ordre : recherche, options, critères et poids, page de test, fiche de décision, construction, tests, fusion. Un test qui échoue renvoie le travail à la construction.",
        caption:
          "Comment une décision devient du code, de la recherche à la fusion. L'exemple réel : issue #107, pull request #108, issue #109, pull request #110.",
        steps: [
          { label: 'Recherche' },
          { label: 'Options' },
          { label: 'Critères et poids' },
          { label: 'Page de test' },
          { label: 'Fiche de décision', ref: '#107 · #108' },
          { label: 'Construction', ref: '#109 · #110' },
          { label: 'Tests' },
          { label: 'Fusion' },
        ],
        accent: 4,
        back: {
          from: 6,
          to: 5,
          label: 'échec',
          text: 'Si les tests échouent, le travail revient à la construction.',
        },
      },
    },
  ),
};
