import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Fix warning about outside lockfile when building inside OneDrive nested path
    root: __dirname,
  },
};

export default nextConfig;
