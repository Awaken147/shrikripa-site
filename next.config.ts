import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Vercel auto-detects standalone – explicit output not needed */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
