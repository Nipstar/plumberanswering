/** Static export for Cloudflare Pages. Server code lives in /functions (Pages Functions). */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
