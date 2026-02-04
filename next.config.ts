import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // Enable static exports for better performance
  output: "standalone",
  // Optimize production builds
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
