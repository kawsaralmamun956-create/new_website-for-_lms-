/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  poweredByHeader: false,
  // Google Fonts মূল HTML-এর মতোই <link> দিয়ে ব্রাউজারে লোড হয়
  optimizeFonts: false,
  async rewrites() {
    // অ্যাডমিন প্যানেল: http://localhost:3000/admin
    return [{ source: '/admin', destination: '/admin/index.html' }];
  },
};

export default nextConfig;
