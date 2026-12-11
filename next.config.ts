import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The floating dev-only "N" badge overlaps the hero's bottom-left corner while
  // developing. It never ships to production; this just keeps local previews clean.
  devIndicators: false,
};

export default nextConfig;
