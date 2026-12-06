import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ['prisma', '@prisma/client'],
  images: {
    domains: ['localhost'],
  },
  // Online ordering was replaced by trade quotes. Old links land on the quote form.
  async redirects() {
    return [
      { source: '/cart', destination: '/quote', permanent: true },
      { source: '/checkout/:path*', destination: '/quote', permanent: true },
      { source: '/orders/:path*', destination: '/contact', permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, max-age=0',
          },
        ],
      },
    ];
  },
  env: {
    // Non-secret environment variables may be added here.
  },
};

export default nextConfig;
