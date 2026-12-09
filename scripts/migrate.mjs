// รัน migration ที่ยังไม่เคยรัน (db/migrations/*.sql ตามลำดับชื่อไฟล์)
//   npm run db:migrate          → อัปเดตโครงสร้างตาราง
//   npm run db:seed             → migrate แล้วใส่ข้อมูลตัวอย่าง (ลบของเดิม!)
import fs from "node:fs";
import path from "node:path";
import pg from "pg";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("ยังไม่ได้ตั้ง DATABASE_URL — คัดลอก .env.example เป็น .env แล้วใส่ค่าที่ได้จากคนสอน");
  process.exit(1);
}

const dir = path.resolve("db/migrations");
const client = new pg.Client({ connectionString: url });
await client.connect();

try {
  await client.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
    name TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT now())`);
  const { rows } = await client.query("SELECT name FROM schema_migrations");
  const done = new Set(rows.map((r) => r.name));

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".sql")).sort();
  let count = 0;
  for (const file of files) {
    if (done.has(file)) continue;
    const sql = fs.readFileSync(path.join(dir, file), "utf8");
    await client.query("BEGIN");
    try {
      await client.query(sql);
      await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file]);
      await client.query("COMMIT");
      console.log(`✓ ${file}`);
      count++;
    } catch (err) {
      await client.query("ROLLBACK");
      throw new Error(`${file}: ${err.message}`);
    }
  }
  console.log(count ? `migrate เสร็จ ${count} ไฟล์` : "ฐานข้อมูลเป็นเวอร์ชันล่าสุดแล้ว");

  if (process.argv.includes("--seed")) {
    await client.query(fs.readFileSync(path.resolve("db/seed.sql"), "utf8"));
    console.log("✓ ใส่ข้อมูลตัวอย่างแล้ว");
  }
} catch (err) {
  console.error(`✗ ${err.message}`);
  process.exitCode = 1;
} finally {
  await client.end();
}
