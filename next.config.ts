import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["pdf-parse", "mammoth"],
  images: {
    unoptimized: true,
  },
  outputFileTracingExcludes: {
    "*": [
      "**/node_modules/typescript/**",
      "**/node_modules/@types/**",
      "**/node_modules/eslint/**",
      "**/node_modules/@img/**",
      "**/node_modules/sharp/**",
      "**/node_modules/pdf-parse/test/**",
      "**/node_modules/pdf-parse/lib/pdf.js/v1.9.426/**",
      "**/node_modules/pdf-parse/lib/pdf.js/v1.10.88/**",
      "**/node_modules/pdf-parse/lib/pdf.js/v2.0.550/**",
    ],
  },
  turbopack: {},
  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = { type: "memory" };
    }
    return config;
  },
};

export default nextConfig;
