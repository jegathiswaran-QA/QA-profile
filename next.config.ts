import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPages ? "/QA-profile" : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: isGitHubPages ? "/QA-profile" : "",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
