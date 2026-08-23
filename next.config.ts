import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
     unoptimized: true, 
     qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.indiaescapes.in",
      },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
