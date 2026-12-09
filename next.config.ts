import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Docker build ตั้ง STANDALONE=1 → ได้ .next/standalone/server.js ไว้รันในกล่อง
  // PM2 / เครื่องตัวเองไม่ต้องตั้ง → ใช้ next start ตามปกติ
  output: process.env.STANDALONE ? "standalone" : undefined,
};

export default nextConfig;
