/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      // Share link (?r): same planner without the site name or links, for posting on Reddit and similar
      { source: '/tools/cash-comet', has: [{ type: 'query', key: 'r', value: '1' }], destination: '/tools/cash-comet/share.html' },
      { source: '/tools/cash-comet', destination: '/tools/cash-comet/index.html' },
      // Old name: the same page still loads here (installed apps and saved links keep working)
      { source: '/tools/money-plan', destination: '/tools/cash-comet/index.html' },
    ]
  },
  async redirects() {
    // Old name: files under the old folder (icons, share image, manifest) moved to the new one
    return [
      { source: '/tools/money-plan/:path+', destination: '/tools/cash-comet/:path+', permanent: true },
      // Short link for the sky calendar, easy to say and send
      { source: '/sky', destination: '/tools/sky-calendar', permanent: false },
    ]
  },
}

export default nextConfig
