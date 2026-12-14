/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  experimental: {
    middlewareClientMaxBodySize: 52428800, // 50 MB — needed for gallery/media uploads proxied through rewrites
    proxyTimeout: 300000, // 5 min (default 30s) — large video uploads go through the /api rewrite
  },
  allowedDevOrigins: [
    'localhost',
    '127.0.0.1',
    '192.168.0.113',
    '192.168.1.5',
    'famished-cowedly-larry.ngrok-free.dev',
  ],
  async rewrites() {
    const backendUrl = process.env.BACKEND_URL || 'http://localhost:5000';
    return [
      {
        source: '/api/:path*',
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: '**.googleapis.com' },
    ],
  },
};

export default nextConfig;
