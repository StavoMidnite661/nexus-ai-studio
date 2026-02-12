import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel handles output automatically - removed standalone for Vercel compatibility
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Enable experimental features for better Vercel performance
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
};

export default nextConfig;
