import type { NextConfig } from "next";
import { brochureDocument } from "@/app/content/brochure";

const nextConfig: NextConfig = {
  experimental: { agentUpgrade: "security" },
  redirects() {
    return [
      {
        source: "/redeem-karma",
        destination: "https://airtable.com/appYC5rV2MkA9FUvU/pagxxUv7hPU9qWHZk/form",
        permanent: false,
      },
    ];
  },
  headers() {
    const headers = [
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "no-referrer" },
    ];
    return [
      ...["/register", "/ticket", "/campus-ambassadors"].map((source) => ({
        source,
        headers,
      })),
      {
        source: brochureDocument.href,
        headers: [
          {
            key: "Content-Disposition",
            value: `attachment; filename="${brochureDocument.filename}"`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
