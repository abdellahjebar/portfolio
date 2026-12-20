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

export default nextConfig;
