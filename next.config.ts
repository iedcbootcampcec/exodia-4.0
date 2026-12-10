import type { NextConfig } from "next";
import { ambassadorOnly } from "./app/lib/launch-mode";

const nextConfig: NextConfig = {
  redirects() {
    if (!ambassadorOnly) return [];

    return ["/", "/register", "/ticket"].map((source) => ({
      source,
      destination: "/campus-ambassadors",
      permanent: false,
    }));
  },
  headers() {
    const headers = [
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "no-referrer" },
    ];
    return ["/register", "/ticket", "/campus-ambassadors"].map((source) => ({
      source,
      headers,
    }));
  },
};

export default nextConfig;
