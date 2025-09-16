/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // Suppress webpack cache warnings for large theme files
    config.infrastructureLogging = {
      level: "error",
    };
    return config;
  },
};

export default nextConfig;
