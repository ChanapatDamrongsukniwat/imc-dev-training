# IMC Training — ระบบลงทะเบียนอบรม

> 📘 **คู่มือ lab ของคลาส Dev Training:** [docs/lab/](docs/lab/README.md) — เริ่มที่ [Lab 0](docs/lab/lab0-setup.md)

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · PostgreSQL (`pg`)

- `/` รายการหลักสูตร · `/courses/<slug>` รายละเอียด + ฟอร์มลงทะเบียน · `/admin` ผู้สมัครล่าสุด
- `/api/health` เช็กว่าแอปทำงานและต่อ DB ได้

## เริ่มต้น (เครื่องตัวเอง)

```bash
npm install
copy .env.example .env        # Windows (Mac/Linux: cp) แล้วใส่ DATABASE_URL
npm run db:seed               # สร้างตาราง + ข้อมูลตัวอย่าง (ล้างข้อมูลเดิม!)
npm run dev                   # http://localhost:3000
```
ไม่มี DB ให้? มี Docker ในเครื่อง → `npm run db:up` แล้วใช้ `DATABASE_URL` ตาม `.env.example`

## คำสั่ง

| คำสั่ง | ทำอะไร |
|---|---|
| `npm run dev` | รันแบบพัฒนา แก้โค้ดแล้วอัปเดตเอง |
| `npm run lint` / `npm run typecheck` | ตรวจโค้ด (CI รันให้ทุก PR) |
| `npm run build` แล้ว `npm start` | แบบ production |
| `npm run db:migrate` | รันไฟล์ใน `db/migrations/` ที่ยังไม่เคยรัน |
| `npm run db:seed` | migrate + ใส่ข้อมูลตัวอย่างจาก `db/seed.sql` |

## โครงสร้าง

```
app/                 หน้าเว็บ (page.tsx) + API (api/*/route.ts)
  courses/[id]/      หน้ารายละเอียด + ฟอร์ม (RegisterForm.tsx, actions.ts)
components/          CourseCard, StatusBadge, Header
lib/                 db.ts (pool), courses.ts, registrations.ts
db/migrations/       โครงสร้างตาราง (เพิ่มไฟล์ใหม่ ห้ามแก้ไฟล์เก่า)
db/seed.sql          ข้อมูลตัวอย่าง
```

## Deploy ด้วย PM2 (บน VM)

```bash
cp .env.example .env && nano .env     # DATABASE_URL, STUDENT, PORT
npm install && npm run db:migrate && npm run build
pm2 start ecosystem.config.cjs && pm2 save
```
อัปเดตรอบถัดไป: `bash scripts/deploy.sh` (pull → install → migrate → build → restart)

## Deploy ด้วย Docker

```bash
docker build -t imc-dev-training-<ชื่อ> .
docker run -d --name imc-<ชื่อ> -p <พอร์ต-docker>:3000 --env-file .env imc-dev-training-<ชื่อ>
# หรือ
HOST_PORT=<พอร์ต-docker> docker compose -p <ชื่อ> up -d --build web
```
> migration ยังรันจากนอกกล่องด้วย `npm run db:migrate` ก่อน run

## ตัวแปรสภาพแวดล้อม (.env)

| ชื่อ | ใช้ทำอะไร |
|---|---|
| `DATABASE_URL` | ที่อยู่ PostgreSQL |
| `APP_NAME` | ชื่อบนหัวเว็บ |
| `STUDENT` | ใช้ตั้งชื่อแอปใน PM2 (`imc-<STUDENT>`) |
| `PORT` | พอร์ตตอน `next start` / PM2 |
