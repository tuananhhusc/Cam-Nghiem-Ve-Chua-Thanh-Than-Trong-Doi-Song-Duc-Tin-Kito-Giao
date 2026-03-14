/** @type {import('next').NextConfig} */
const repoName = "Cam-Nghiem-Ve-Chua-Thanh-Than-Trong-Doi-Song-Duc-Tin-Kito-Giao";
const isGithubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  basePath: isGithubActions ? `/${repoName}` : "",
  assetPrefix: isGithubActions ? `/${repoName}/` : undefined
};

export default nextConfig;

