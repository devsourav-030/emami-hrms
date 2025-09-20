/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: process.env.BASEPATH,
  reactStrictMode: false,
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
   rewrites() {
  return [
    {
      source: '/uploads/:path*',
      destination: '/api/uploads/:path*',
    },
  ];
},

}

export default nextConfig
