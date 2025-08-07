import type { NextConfig } from "next";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'image.tmdb.org',
        port: '',
        pathname: '/t/p/**', // Cho phép tất cả các path bắt đầu bằng /t/p/
      },
    ],
  },
};

export default nextConfig;
