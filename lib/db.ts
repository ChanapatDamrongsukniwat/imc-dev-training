import "server-only";

import { Pool } from "pg";

// Pool เดียวใช้ทั้งแอป (เก็บใน globalThis กันสร้างซ้ำตอน dev hot reload)
const g = globalThis as unknown as { __pool?: Pool };

export function db(): Pool {
  if (!g.__pool) {
    const url = process.env.DATABASE_URL;
    if (!url) {
      throw new Error("ยังไม่ได้ตั้ง DATABASE_URL — คัดลอก .env.example เป็น .env แล้วใส่ค่า");
    }
    g.__pool = new Pool({ connectionString: url, max: 5, connectionTimeoutMillis: 5000 });
    // connection ที่ว่างอยู่หลุด (db restart) → log ไว้ ไม่ให้แอปล่มทั้งตัว
    g.__pool.on("error", (err) => console.error("PostgreSQL idle connection error:", err.message));
  }
  return g.__pool;
}
