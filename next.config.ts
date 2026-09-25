import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    // Ignore TypeScript errors during build
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // swcMinify: true,
  output: "standalone", // required for server deployment
  compress: true,
  poweredByHeader: false,
  images: {
    domains: [
      "http://ringsexchange.com/",
    ], // set this if you're loading images from external sources
  },
};

export default nextConfig;
