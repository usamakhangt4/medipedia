/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // This helps prevent some hydration mismatches
  experimental: {
    // This option helps with hydration in development
  },
  eslint: {
    // Don't stop production builds when there are ESLint errors
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig 