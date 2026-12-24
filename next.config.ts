import type { NextConfig } from "next";

const pagesExport = process.env.PAGES_EXPORT === "true";

const nextConfig: NextConfig = {
  ...(pagesExport && {
    output: "export",
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
    images: { unoptimized: true },
  }),
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: !pagesExport,
  partialPrefetching: !pagesExport,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

