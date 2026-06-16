import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: "/marmeladnaya-bukhta",
  assetPrefix: "/marmeladnaya-bukhta",
};

export default nextConfig;