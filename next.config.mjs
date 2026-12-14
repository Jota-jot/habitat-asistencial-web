/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "habitatasistencial.es" }],
        destination: "https://www.habitatasistencial.es/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
