/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/site.html' },
        { source: '/admin', destination: '/admin/index.html' },
      ],
    };
  },
};

export default nextConfig;