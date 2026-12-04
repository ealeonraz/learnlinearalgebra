/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Old sidebar/sitemap link that never existed as a route.
      { source: "/matrices-and-determinants", destination: "/matrices-determinants", permanent: true },
      { source: "/matrices-and-determinants/:path*", destination: "/matrices-determinants/:path*", permanent: true },
      // Orphan page that only duplicated Matrix Operations.
      {
        source: "/matrices-determinants/matrix-factorizations",
        destination: "/matrices-determinants/matrix-operations",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
