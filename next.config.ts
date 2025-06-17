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
};

export default nextConfig;

