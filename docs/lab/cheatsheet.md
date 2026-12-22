# Cheatsheet

## Claude Code
```
อ่านโปรเจ็คนี้ทั้งหมด แล้วสรุปให้หน่อย        ← เริ่มงานกับ repo ใหม่
เห็น… / ควรเป็น… / เจอตอน… / อธิบายสาเหตุก่อนแก้  ← แก้ bug
<วาง error> ช่วยบอกสาเหตุ                       ← อ่าน log
```
`Shift+Tab` สลับ plan mode · `Esc` หยุด · `/clear` เริ่มเรื่องใหม่

## ในเครื่องตัวเอง (Windows · PowerShell)
```powershell
copy .env.example .env          # ใส่ DATABASE_URL
npm run db:seed                 # ตาราง + ข้อมูลตัวอย่าง
npm run dev                     # http://localhost:3000
npm run lint && npm run typecheck
```

## Git: feat/* → main
```bash
git switch main && git pull origin main
git switch -c feat/<ชื่อ>-<เรื่อง>
git add <ไฟล์> && git commit -m "fix: ..."
git push -u origin feat/<ชื่อ>-<เรื่อง>
# GitHub: Compare & pull request → Fixes #N → CI เขียว → Reviewer → Merge → Delete branch
```

## Deploy PM2 (บน VM · user `imc` · โฟลเดอร์ `~/class/<ชื่อ>`)
```bash
# ครั้งแรก
mkdir -p ~/class/<ชื่อ> && cd ~/class/<ชื่อ>
git clone <url> && cd imc-dev-training && cp .env.example .env && nano .env
npm install && npm run db:seed && npm run build
pm2 start ecosystem.config.cjs          # งานจริงตามด้วย pm2 save
# ทุกครั้งหลัง merge
git pull origin main && npm install && npm run db:migrate && npm run build && pm2 restart imc-<ชื่อ>
# ดูอาการ
pm2 ls
pm2 logs imc-<ชื่อ> --lines 50 --nostream
curl localhost:<พอร์ต>/api/health
```

## Deploy Docker
```bash
docker build -t imc-dev-training-<ชื่อ> .
docker run -d --name imc-<ชื่อ> -p <พอร์ต-docker>:3000 --env-file .env imc-dev-training-<ชื่อ>
docker ps / docker ps -a
docker logs --since 10m imc-<ชื่อ>
# อัปเดต
git pull origin main && npm run db:migrate
docker build -t imc-dev-training-<ชื่อ> .
docker stop imc-<ชื่อ> && docker rm imc-<ชื่อ>
docker run -d --name imc-<ชื่อ> -p <พอร์ต-docker>:3000 --env-file .env imc-dev-training-<ชื่อ>
# งานจริง: docker image prune -f ลบ image เก่า · ทางลัด docker compose up -d --build web
```

## ของใครของมัน
| | pp | mew |
|---|---|---|
| `<พอร์ต>` / `<พอร์ต-docker>` | 4101 / 4201 | 4102 / 4202 |
| ห้ามใช้ | `pm2 ... all` · `sudo` · แตะแอปที่ไม่ใช่ของตัวเอง | ← |

## แอปพัง
```
ps → logs → ถาม Claude + ดู PR ล่าสุด → แก้ (.env? migrate?) หรือ revert ผ่าน PR → deploy ใหม่
```
