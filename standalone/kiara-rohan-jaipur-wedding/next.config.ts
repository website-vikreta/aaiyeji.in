import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/to-kiara-rohan-jaipur-wedding',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
