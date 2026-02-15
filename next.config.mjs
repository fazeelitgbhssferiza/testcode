/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,

  // ✅ Turbopack (optional)
  turbopack: {
    root: ".", // just use the current project root
  },

  // ✅ External images configuration
  images: {
    domains: ["img.drz.lazcdn.com"], // allow images from your products.json
  },
};

export default nextConfig;
