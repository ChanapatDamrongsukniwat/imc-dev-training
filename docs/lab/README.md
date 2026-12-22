# Dev Training v2 · ลงมือจริง จาก Issue ถึง Production

แอปที่ใช้ทั้งคลาส: **IMC Training** ระบบลงทะเบียนอบรม (Next.js + TypeScript + Tailwind + PostgreSQL) — โครงเดียวกับโปรเจกต์จริงของทีม

```
รับ issue → ให้ Claude อ่าน repo + แก้ → branch feat/* → PR (CI ต้องผ่าน) → merge เข้า main
        → SSH เข้า VM → .env → migrate → build → pm2
        → ทำซ้ำด้วย Docker ทีละคำสั่ง
        → แอปพัง! อ่าน log → หาสาเหตุ → แก้ → deploy ใหม่
```

## ตารางเวลา (3.5 ชม.)

| เวลา | ทำอะไร | Lab |
|---|---|---|
| 0:00–0:15 | รับ issue · เช็กเครื่อง · ตั้ง `.env` | [Lab 0](lab0-setup.md) |
| 0:15–0:55 | Vibecode: ให้ Claude อ่าน repo → แก้ bug ด้วยการเล่าอาการ → เพิ่มหลักสูตรของตัวเอง | [Lab 1](lab1-vibecode.md) |
| 0:55–1:40 | GitHub: `feat/*` → commit → push → PR → CI → review → merge | [Lab 2](lab2-github.md) |
| 1:40–1:50 | พัก | |
| 1:50–2:30 | Deploy PM2: SSH → clone → `.env` → migrate → build → pm2 | [Lab 3](lab3-pm2.md) |
| 2:30–3:05 | Deploy Docker ทีละคำสั่ง: build → run → logs → อัปเดต | [Lab 4](lab4-docker.md) |
| 3:05–3:25 | แอปพัง ทำไง: อ่าน log → หาสาเหตุ → แก้ → deploy ใหม่ | [Lab 5](lab5-when-it-breaks.md) |
| 3:25–3:30 | แจก cheatsheet | [Cheatsheet](cheatsheet.md) |

## ของใครของมัน

| | pp | mew | ในคำสั่งเขียนว่า |
|---|---|---|---|
| branch | `feat/pp-<เรื่อง>` | `feat/mew-<เรื่อง>` | `feat/<ชื่อ>-<เรื่อง>` |
| พอร์ต PM2 | 4101 | 4102 | `<พอร์ต>` |
| พอร์ต Docker | 4201 | 4202 | `<พอร์ต-docker>` |
| DB ในเครื่อง / บน VM | `imc_pp_dev` / `imc_pp` | `imc_mew_dev` / `imc_mew` | `imc_<ชื่อ>_dev` / `imc_<ชื่อ>` |
| โฟลเดอร์บน VM | `~/class/pp` | `~/class/mew` | `~/class/<ชื่อ>` |
| ชื่อแอปใน PM2 และ container | `imc-pp` | `imc-mew` | `imc-<ชื่อ>` |

> เห็น `<ชื่อ>` `<พอร์ต>` ในคำสั่ง → แทนด้วยของตัวเอง (ไม่ต้องพิมพ์ `< >`)

## ⚠️ VM เครื่องนี้มีงานจริงรันอยู่

ทุกคน login ด้วย user `imc` เดียวกัน และเครื่องนี้มีเว็บงานจริงรันอยู่ด้วย
- ทำงานในโฟลเดอร์ `~/class/<ชื่อ>` ของตัวเองเท่านั้น
- `pm2` / `docker` ทุกคำสั่งระบุชื่อของตัวเอง — **ห้ามใช้ `all`** (เช่น `pm2 restart all`)
- เห็น `my-next-app` หรือ container อื่นที่ไม่ใช่ `imc-<ชื่อ>` → ห้ามแตะ
- ห้ามใช้ `sudo`
- `docker` บนเครื่องนี้คือ **Podman** — คำสั่งเหมือน Docker ทุกอย่างที่ใช้ในคลาส
