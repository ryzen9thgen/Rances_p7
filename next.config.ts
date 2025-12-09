/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*', 
        destination: 'https://nestjs-ayko.onrender.com/:path*', 
      },
    ];
  },
};

export default nextConfig;