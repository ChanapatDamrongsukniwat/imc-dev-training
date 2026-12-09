import os from "node:os";
import { db } from "@/lib/db";
import pkg from "@/package.json";

export const dynamic = "force-dynamic";

// GET /api/health → แอปยังทำงานไหม + ต่อ DB ได้ไหม (ใช้กับ Docker healthcheck)
export async function GET() {
  let database = "ok";
  try {
    await db().query("SELECT 1");
  } catch (err) {
    database = `error: ${(err as Error).message}`;
  }
  return Response.json(
    {
      status: database === "ok" ? "ok" : "degraded",
      app: process.env.APP_NAME || "IMC Training",
      version: pkg.version,
      database,
      host: os.hostname(),
      uptimeSec: Math.round(process.uptime()),
    },
    { status: database === "ok" ? 200 : 503 }
  );
}
