import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The price estimate page moved to /valuation-tool; keep old links working.
  async redirects() {
    return [
      { source: "/valuation", destination: "/valuation-tool", permanent: true },
    ];
  },
  // cacheComponents is left off for the MVP: pages fetch the API with time-based
  // revalidation (see src/lib/api.ts). Revisit when adding Suspense streaming.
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
