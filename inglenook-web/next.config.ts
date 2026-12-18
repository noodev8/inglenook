import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Images stored on the Venue Manager server (uploaded through the admin)
      {
        protocol: 'https',
        hostname: 'venuemanager.noodev8.com',
        pathname: '/media/**',
      },
    ],
  },
};

export default nextConfig;
