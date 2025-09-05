import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  optimizePackageImports: ["@chakra-ui/react"],
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:5000/api/:path*",
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'example.com',
        port: '',
        pathname: '/**', // allow any path
      },
      // If you need subdomains:
      // { protocol: 'https', hostname: '**.example.com', pathname: '/**' },
    ],
  },
};

export default nextConfig;
