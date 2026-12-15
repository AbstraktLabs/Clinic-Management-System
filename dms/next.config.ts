import type { NextConfig } from "next";

// The public website that is allowed to call this API from the browser (CORS).
// Live: set WEBSITE_ORIGIN=https://dental.com on the dms deployment, then rebuild.
// Local: falls back to the website's dev server on port 3001.
const websiteOrigin = (process.env.WEBSITE_ORIGIN || "http://localhost:3001").trim().replace(/\/$/, "");

const nextConfig: NextConfig = {
  reactCompiler: true,
  serverExternalPackages: ["pdfkit"],
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: websiteOrigin },
          { key: "Access-Control-Allow-Methods", value: "GET,POST,PUT,PATCH,DELETE,OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "Content-Type, Authorization" },
          { key: "Access-Control-Allow-Credentials", value: "true" },
        ],
      },
    ];
  },
};

export default nextConfig;
