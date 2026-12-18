import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      // Images stored on the Venue Manager server (uploaded through the admin)
      {
        protocol: 'https',
        hostname: 'venuemanager.noodev8.com',
        pathname: '/media/**',
      },
    ],
  },
  // Old page addresses from the previous site keep working.
  async redirects() {
    return [
      { source: '/charity', destination: '/community', permanent: true },
      { source: '/contact', destination: '/visit', permanent: true },
      { source: '/events', destination: '/menus', permanent: true },
    ]
  },
}

export default nextConfig
