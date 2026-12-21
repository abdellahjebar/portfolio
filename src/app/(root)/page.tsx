import Link from 'next/link';
import { defaultLocale, pathFor } from '@/lib/routes';

// `/` (decision 0020): every visitor is sent to the English home page at once, without a script. The two links
// stay for a browser that does not follow the redirect.
export default function Arrival() {
  const home = pathFor(defaultLocale);
  return (
    <main>
      <meta httpEquiv="refresh" content={`0; url=${home}`} />
      <link rel="canonical" href={home} />
      <ul>
        <li>
          <Link href="/en/" lang="en" hrefLang="en">
            English
          </Link>
        </li>
        <li>
          <Link href="/fr/" lang="fr" hrefLang="fr">
            Français
          </Link>
        </li>
      </ul>
    </main>
  );
}
