import path from 'node:path';
import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

// Static export (decision 0012): `next build` writes plain files to out/, served by any static host.
// No server features: no Proxy, rewrites, redirects, headers, ISR or Server Actions.
const nextConfig: NextConfig = {
  output: 'export',
  // Each page becomes a folder with an index.html: /fr/ is out/fr/index.html.
  trailingSlash: true,
  // The default image loader needs a server.
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

// Articles are MDX compiled at build time (decision 0024). Turbopack passes plugins by name or path, as strings;
// a local plugin needs an absolute path, since the loader does not resolve it from the project folder.
const local = (file: string) => path.join(import.meta.dirname, 'mdx', file);
const withMDX = createMDX({
  options: {
    remarkPlugins: [
      'remark-frontmatter',
      ['remark-mdx-frontmatter', { name: 'frontmatter' }],
      'remark-gfm',
      local('remark-closed-vocabulary.mjs'),
    ],
    rehypePlugins: [local('rehype-sidenotes.mjs')],
  },
});

export default withMDX(nextConfig);
