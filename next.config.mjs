/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  async rewrites() {
    return {
      // Serve the new homepage (public/home/index.html) at "/", ahead of the app route.
      beforeFiles: [{ source: "/", destination: "/home/index.html" }],
    }
  },
  async redirects() {
    return [
      { source: "/procurement", destination: "/", permanent: true },
      { source: "/pharma", destination: "/", permanent: true },
      { source: "/shield", destination: "/", permanent: true },
      { source: "/claims", destination: "/", permanent: true },
    ]
  },
}

export default nextConfig
