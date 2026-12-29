import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  outputFileTracingIncludes: {
    '/api/settings': ['./src/data/settings.json'],
  },
};

export default nextConfig;
