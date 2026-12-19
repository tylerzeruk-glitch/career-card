import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // the PDF renderer carries its own layout engine and font parser; it runs from node_modules rather than the bundle
  // and the share picture's browser (lib/og/snap.ts) likewise, with the packed Chromium it unpacks at run time traced in beside it
  serverExternalPackages: ['@react-pdf/renderer', '@sparticuz/chromium', 'playwright-core'],
  outputFileTracingIncludes: { '/u/*/og': ['./node_modules/@sparticuz/chromium/bin/**', './node_modules/playwright-core/**'] },
  // CareerCards is retired: no accounts, so the old sign-in addresses go to the front door
  async redirects() {
    return [
      { source: '/login', destination: '/', permanent: false },
      { source: '/auth/:path*', destination: '/', permanent: false },
    ];
  },
};

export default nextConfig;
