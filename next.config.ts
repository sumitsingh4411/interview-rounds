import type { NextConfig } from "next";

// A static site: `next build` writes every page to out/, and GitHub Pages serves that folder
// (.github/workflows/pages.yml) at interview-rounds.nextjoblist.com (public/CNAME). No server, so nothing here may
// read a request: no route handlers that look at headers, no middleware, no image optimisation.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
