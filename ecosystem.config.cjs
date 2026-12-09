// PM2:  pm2 start ecosystem.config.cjs
// ผู้เรียนหลายคนใช้ VM เดียวกัน → ชื่อแอปและ PORT ของใครของมัน (อ่านจาก .env)
// ต้อง npm run build ก่อน · DATABASE_URL อยู่ใน .env (next start โหลดเอง)
try {
  process.loadEnvFile(`${__dirname}/.env`);
} catch {
  // ไม่มี .env ก็ใช้ค่าเริ่มต้น
}
const student = process.env.STUDENT || "demo";

module.exports = {
  apps: [
    {
      name: `imc-dev-training-${student}`,
      cwd: __dirname,
      // เรียก Next ด้วย node ตรงๆ ใช้ได้ทั้ง Windows / Linux
      script: "node_modules/next/dist/bin/next",
      args: "start",
      instances: 1,
      autorestart: true,
      max_memory_restart: "500M",
      time: true,
      env: {
        NODE_ENV: "production",
        PORT: process.env.PORT || 3000,
        NEXT_TELEMETRY_DISABLED: "1",
      },
    },
  ],
};
