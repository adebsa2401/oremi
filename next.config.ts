import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          destination: "/welcome/1",
        },
        {
          source: "/welcome",
          destination: "/welcome/1",
        },
      ],
    };
  },
};

export default nextConfig;
