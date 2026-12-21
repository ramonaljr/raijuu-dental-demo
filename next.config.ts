import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/dental-demo",
  images: {
    unoptimized: true,
  },
  redirects: async () => [
    {
      source: "/",
      destination: "/dental-demo",
      basePath: false,
      permanent: false,
    },
  ],
};

export default nextConfig;
