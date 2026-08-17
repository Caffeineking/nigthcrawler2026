/** @type {import('next').NextConfig} */
const isPages = process.env.DEPLOY_TARGET === 'gh-pages';
const repoBase = '/nigthcrawler2026';

const nextConfig = {
  reactStrictMode: true,
  output: isPages ? 'export' : undefined,
  basePath: isPages ? repoBase : undefined,
  assetPrefix: isPages ? repoBase + '/' : undefined,
  trailingSlash: isPages ? true : undefined,
  images: {
    unoptimized: isPages,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' }
    ]
  }
};

export default nextConfig;
