# IMC Training — คำแนะนำสำหรับ Claude Code

@AGENTS.md

ระบบลงทะเบียนอบรม · Next.js 16 App Router + TypeScript + Tailwind 4 + PostgreSQL (`pg`, ไม่ใช้ ORM)
คนในทีมบางคนเป็นมือใหม่ — เขียนให้อ่านง่าย คอมเมนต์ภาษาไทยสั้นๆ

## โครงสร้าง
- `app/` — หน้าเว็บและ API (`route.ts`) · ฟอร์มใช้ server action (`actions.ts`)
- `components/` — UI ที่ใช้ซ้ำ
- `lib/` — คุยกับ DB (`db.ts` = pool, `courses.ts`, `registrations.ts`) ใช้ได้เฉพาะฝั่ง server
- `db/migrations/NNN_*.sql` — โครงสร้างตาราง รันด้วย `npm run db:migrate`
- `db/seed.sql` — ข้อมูลตัวอย่าง

## คำสั่ง
- `npm run dev` → http://localhost:3000
- `npm run lint` และ `npm run typecheck` ต้องผ่านก่อนเปิด PR
- `npm run db:migrate` / `npm run db:seed`

## กติกา
- SQL ใช้ parameter (`$1`, `$2`) เสมอ ห้ามต่อ string
- เปลี่ยนโครงสร้างตาราง = เพิ่มไฟล์ migration ใหม่ ห้ามแก้ไฟล์ที่ merge ไปแล้ว และเขียนใน PR ว่าต้องรัน `npm run db:migrate`
- ห้ามเพิ่ม dependency ใหม่โดยไม่ถามก่อน
- ห้าม commit `.env`, `node_modules/`, `.next/`
- งานใหม่ทำบน branch `feat/<รหัส>-<เรื่อง>` แล้วเปิด PR เข้า `main` ไม่ commit ลง `main` ตรงๆ
