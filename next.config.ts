import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  // Served at the root of cjnnemeka.com, so no basePath. Setting one makes every
  // asset resolve under /Portfolio, which 404s on the custom domain and renders
  // the site with no CSS or JS. Only reinstate it if the canonical URL ever
  // becomes cjnnemeka.github.io/Portfolio.
  basePath: '',
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: '',
  },
};

export default nextConfig;
