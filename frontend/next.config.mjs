/** @type {import('next').NextConfig} */
const nextConfig = {
  /* existing config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.dribbble.com',
      },
    ],
  },
};

export default nextConfig;
