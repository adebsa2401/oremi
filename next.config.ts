import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/welcome",
          destination: "/welcome/1",
        },
      ],
    };
  },
};

export default nextConfig;
