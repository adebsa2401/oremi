import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverComponentsExternalPackages: [
      '@prisma/client',
      '@neondatabase/serverless',
      'openai',
      'formidable',
      '@types/formidable'
    ],
  },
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
        {
          source: "/dashboard/invoice/auto",
          destination: "/dashboard/invoice/auto/1",
        },
      ],
    };
  },
};

export default nextConfig;

