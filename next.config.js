/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // This helps prevent some hydration mismatches
  experimental: {
    // This option helps with hydration in development
    missingSuspenseWithCSRBailout: false,
  }
}

module.exports = nextConfig 