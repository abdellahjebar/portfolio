import Link from 'next/link';
import { redirectScript } from '@/lib/language-redirect';

// `/` (decision 0013): a script sends at once to the browser's language; without JavaScript, the two links stay.
export default function LanguageChoice() {
  return (
    <main>
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <ul>
        <li>
          <Link href="/fr/" lang="fr" hrefLang="fr">
            Français
          </Link>
        </li>
        <li>
          <Link href="/en/" lang="en" hrefLang="en">
            English
          </Link>
        </li>
      </ul>
    </main>
  );
}
