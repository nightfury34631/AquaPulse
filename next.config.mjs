/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site — no server, no API routes.
  output: 'export',
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  // No Next.js dev badge, even in `npm run dev` (production builds never include it).
  devIndicators: false,
};

export default nextConfig;
