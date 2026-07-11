/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_BACKEND_API_URL || "https://spendtrail-backend-85132303481.asia-south1.run.app"}/:path*`,
      },
    ]
  },
}

export default nextConfig
