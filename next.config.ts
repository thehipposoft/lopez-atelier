import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 90: lightbox de alta calidad
    qualities: [75, 90],
    remotePatterns: [
      new URL("https://olivedrab-seahorse-981397.hostingersite.com/**"),
    ],
  },
};

export default nextConfig;
