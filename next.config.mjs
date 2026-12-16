/** @type {import('next').NextConfig} */
const nextConfig = {
  // The academy home page is the static site in public/site.
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/site/index.html" }] };
  },
};

export default nextConfig;
