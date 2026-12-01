/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // The site is one home page plus the Emoline case study. Old page URLs land on the matching section.
  async redirects() {
    return [
      { source: '/work', destination: '/#work', permanent: true },
      { source: '/about', destination: '/#experience', permanent: true },
    ]
  },
}

export default nextConfig
