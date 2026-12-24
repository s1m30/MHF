/** @type {import('next').NextConfig} */
const nextConfig = {
  // Emits a plain static site to ./out — deployable to Netlify, GitHub Pages or
  // any static host with no Node server.
  output: 'export',

  // next/image's optimiser needs a server, which a static export does not have.
  images: { unoptimized: true },

  // Emit about/index.html rather than about.html, so static hosts resolve
  // /about without extra rewrite rules.
  trailingSlash: true,
};

export default nextConfig;
