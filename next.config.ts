import path from 'node:path';
import { fileURLToPath } from 'node:url';

import type { NextConfig } from 'next';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  outputFileTracingRoot: projectRoot,
  reactStrictMode: false,
  async redirects() {
    return [
      { source: '/garage', destination: '/projects', permanent: true },
      { source: '/timeline', destination: '/experience', permanent: true },
      { source: '/education', destination: '/research', permanent: true },
      { source: '/student', destination: '/education', permanent: true },
      { source: '/real-me', destination: '/', permanent: true },
      { source: '/me', destination: '/', permanent: true },
      // Writing is paused until there are real posts; send old links home for now.
      { source: '/blog', destination: '/', permanent: false },
      { source: '/blog/:slug*', destination: '/', permanent: false },
    ];
  },
  images: {
    // Serve AVIF (then WebP) from next/image — big byte savings on the photo-heavy
    // hero, gallery, and wallpaper vs. the JPEG/PNG/WebP sources.
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
