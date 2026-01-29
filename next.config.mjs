/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pixies.et',
      },
      {
        protocol: 'https',
        hostname: 'images.lyfstudios.ca',
      },
    ],
  },
}

export default nextConfig
