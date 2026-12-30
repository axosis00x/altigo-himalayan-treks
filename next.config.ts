import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    qualities: [75, 90],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/login", destination: "/sign-in", permanent: true },
      { source: "/signup", destination: "/sign-up", permanent: true },
      {
        source: "/dashboard/customer/booking",
        destination: "/dashboard/customer/new-booking",
        permanent: true,
      },
    ];
  },
  async headers() {
    const imageCacheHeaders = [
      {
        key: "Cache-Control",
        value: "public, max-age=31536000, stale-while-revalidate=86400",
      },
    ];

    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];

    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/backgrounds/:path*",
        headers: imageCacheHeaders,
      },
      {
        source: "/gallery/:path*",
        headers: imageCacheHeaders,
      },
      {
        source: "/ebc/:path*",
        headers: imageCacheHeaders,
      },
      {
        source: "/abc/:path*",
        headers: imageCacheHeaders,
      },
      {
        source: "/upper-mustang/:path*",
        headers: imageCacheHeaders,
      },
      {
        source: "/logo.webp",
        headers: imageCacheHeaders,
      },
    ];
  },
};

export default nextConfig;
