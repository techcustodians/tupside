import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  ...(process.env.DOCKER_BUILD === 'true' ? { output: 'standalone' as const } : {}),
  transpilePackages: ['@tupside/ui', '@tupside/shared', '@tupside/types'],
};

export default nextConfig;
