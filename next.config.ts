import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  /* config options here */
  eslint: {
    ignoreDuringBuilds: true, // Only for temporary builds
  },
  typescript: {
    ignoreBuildErrors: true, // Only for temporary builds
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);