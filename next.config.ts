import type { NextConfig } from "next";

/**
 * Fully static export — works on Vercel, Netlify and GitHub Pages.
 *
 * GitHub Pages serves a project site from a sub-folder (https://user.github.io/repo-name/).
 * For that case build with NEXT_PUBLIC_BASE_PATH=/repo-name (the included GitHub
 * Actions workflow does this automatically). Leave it empty everywhere else.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
