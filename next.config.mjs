/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compiler: {
    emotion: true,
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },
  experimental: {
    optimizePackageImports: ["@mui/material", "@mui/icons-material", "@mui/lab"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  output: "standalone",
};

export default nextConfig;