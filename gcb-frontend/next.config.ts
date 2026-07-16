import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  generateBuildId: async () => {
    return 'build-' + Date.now()
  },
  /* config options here */
};

export default nextConfig;
