import type { NextConfig } from "next";

// A plain static site: `npm run build` writes HTML, CSS, JS and images to out/.
// PAGES_BASE_PATH is the sub-path when hosted under one, e.g. "/shruchi" for
// username.github.io/shruchi; leave it unset for a domain root.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
