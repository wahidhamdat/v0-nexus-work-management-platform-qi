/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  async redirects() {
    // One page now. Every route the site has ever published lands on it.
    return [
      { source: "/ar", destination: "/", permanent: true },
      { source: "/procurement", destination: "/", permanent: true },
      { source: "/pharma", destination: "/", permanent: true },
      { source: "/shield", destination: "/", permanent: true },
      { source: "/claims", destination: "/", permanent: true },
      { source: "/home/index.html", destination: "/", permanent: true },
    ]
  },
}

export default nextConfig
