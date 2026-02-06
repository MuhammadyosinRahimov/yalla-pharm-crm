import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "5071",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "api",
        port: "5071",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
