import type { NextConfig } from "next";

const defaultApiBaseUrl =
  "https://saleszawy-production.up.railway.app/api/v1";
const imageApiBaseUrls = new Set(
  [
    defaultApiBaseUrl,
    process.env.INTERNAL_API_URL,
    process.env.API_URL,
  ].filter((value): value is string => Boolean(value)),
);
const imageRemotePatterns = Array.from(imageApiBaseUrls, (baseUrl) => {
  const apiUrl = new URL(baseUrl);
  const protocol = apiUrl.protocol.slice(0, -1);

  if (protocol !== "http" && protocol !== "https") {
    throw new Error(`Unsupported API image URL protocol: ${protocol}`);
  }

  const imageProtocol: "http" | "https" =
    protocol === "http" ? "http" : "https";

  return {
    protocol: imageProtocol,
    hostname: apiUrl.hostname,
    port: apiUrl.port,
    pathname: "/**",
  };
});

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: imageRemotePatterns,
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
