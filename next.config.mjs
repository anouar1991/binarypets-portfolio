/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ensure clean App Router builds
  reactStrictMode: true,
  // Optimize production builds
  swcMinify: true,
};

export default nextConfig;
