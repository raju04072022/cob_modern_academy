import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  //  async headers() {
  //   return [
  //     {
  //       source: "/api/:path*",
  //       headers: [
  //         {
  //           key: "Cache-Control",
  //           value: "public, max-age=60, stale-while-revalidate=120",
  //         },
  //       ],
  //     },
  //      {
  //       source: "/:all*(png|jpg|jpeg|gif|svg|webp|ico)",
  //       headers: [
  //         {
  //           key: "Cache-Control",
  //           value: "public, max-age=600, stale-while-revalidate=600",
  //         },
  //       ],
  //     },
  //     {
  //     source: "/:all*(css)",
  //     headers: [
  //       {
  //         key: "Cache-Control",
  //         value: "public, max-age=600, stale-while-revalidate=600",
  //       },
  //     ],
  //   },
  //     {
  //     source: "/api/:path*",
  //     headers: [
  //       {
  //         key: "Cache-Control",
  //         value: "no-store",
  //       },
  //     ],
  //   },
  //   ];
  // },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'svawzzxmguswxzveajku.supabase.co',
        port: '', // leave empty unless using a non-default port
        pathname: '/**', // allow all paths under this host
      },
    ],
  },
};

export default nextConfig;
