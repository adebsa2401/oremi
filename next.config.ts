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
        {
          source: "/dashboard/sinister/new",
          destination: "/dashboard/sinister/new/1",
        },
      ],
    };
  },
};

export default nextConfig;
