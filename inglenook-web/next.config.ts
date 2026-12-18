import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Images stored on the Venue Manager server (uploaded through the admin)
      {
        protocol: 'https',
        hostname: 'pubweb.noodev8.com',
        pathname: '/media/**',
      },
      // New name (rename to venuemanager, docs/RENAME.md); the old one goes in step 5
      {
        protocol: 'https',
        hostname: 'venuemanager.noodev8.com',
        pathname: '/media/**',
      },
    ],
  },
};

export default nextConfig;
