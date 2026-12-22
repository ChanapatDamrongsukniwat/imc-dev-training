# Lab 3 · Deploy ด้วย PM2 (40 นาที)

> `<ชื่อ>` = pp / mew · `<พอร์ต>` = 4101 (pp) / 4102 (mew) · อ่านกติกา VM ใน [README](README.md) ก่อน

## ครั้งแรก (ทำครั้งเดียว)

```bash
ssh imc@<IP>
mkdir -p ~/class/<ชื่อ> && cd ~/class/<ชื่อ>
git clone https://github.com/ChanapatDamrongsukniwat/imc-dev-training.git
cd imc-dev-training
cp .env.example .env
nano .env
```
ใน `.env` แก้ 3 บรรทัด (ใช้ `DATABASE_URL` **ของ VM** ที่เป็น `10.10.10.10` ไม่ใช่ของ dev):
```
DATABASE_URL=postgres://imc_<ชื่อ>:…@10.10.10.10:5440/imc_<ชื่อ>
STUDENT=<ชื่อ>
PORT=<พอร์ต>
```
`Ctrl+O` Enter บันทึก · `Ctrl+X` ออก แล้ว:
```bash
npm install            # Next.js โหลดนานหน่อย ~1 นาที
npm run db:seed        # ครั้งแรก: สร้างตาราง + ข้อมูลตัวอย่าง
npm run build
pm2 start ecosystem.config.cjs
```
เปิด `http://<IP>:<พอร์ต>` 🎉 · ลองปิดหน้าต่าง SSH แล้วรีเฟรช → เว็บยังอยู่ (PM2 ดูแลให้)

> งานจริงจะตามด้วย `pm2 save` ให้เปิดเองหลังเครื่องรีบูต — **วันนี้ไม่ต้องรัน** เพราะจะไปบันทึกทับรายการแอปงานจริงของ user `imc`

## รอบถัดไป (ทุกครั้งที่ merge PR ใหม่) — 3 บรรทัดที่ทีมใช้จริง

```bash
cd ~/class/<ชื่อ>/imc-dev-training
git pull origin main
npm run build
pm2 restart imc-<ชื่อ>
```
> ถ้ามีคนเพิ่ม library ใหม่ (package.json เปลี่ยน) ให้ `npm install` ก่อน build

## ดูว่ายังโอเคไหม

```bash
pm2 ls                                                  # ของเราต้องเป็น online (เห็นแอปคนอื่นด้วย ห้ามแตะ)
pm2 logs imc-<ชื่อ> --lines 50 --nostream  # log ล่าสุด 50 บรรทัด
curl http://localhost:<พอร์ต>/api/health                # database ต้องเป็น "ok"
```

## ฝึกรอบจริง

ให้เพื่อน merge PR ใหม่ → ทุกคนรัน 3 บรรทัดด้านบน → รีเฟรชเว็บ เห็นของใหม่

## ปัญหาที่เจอบ่อย

| อาการ | แก้ |
|---|---|
| SSH `Connection timed out` | IP ผิด หรือ Wi-Fi บล็อกพอร์ต 22 |
| `ยังไม่ได้ตั้ง DATABASE_URL` | ลืมสร้าง `.env` หรือพิมพ์ชื่อผิด |
| `password authentication failed` | `DATABASE_URL` ผิด — copy จากแชตใหม่ |
| `EADDRINUSE` | พอร์ตชน — เช็กว่า `PORT` ใน `.env` เป็นของตัวเอง |
| `Could not find a production build` | ยังไม่ได้ `npm run build` |
| แก้ `PORT` ใน `.env` แล้วแอปยังอยู่พอร์ตเดิม | `pm2 restart` ไม่โหลดค่าใหม่ → `pm2 delete imc-<ชื่อ>` แล้ว `pm2 start ecosystem.config.cjs` |
| เปิดจากเครื่องตัวเองไม่ขึ้น แต่ `curl` บน VM ได้ | พอร์ตยังไม่เปิดจากข้างนอก — บอกคนสอน |
| เว็บไม่เปลี่ยนหลัง deploy | ลืม build หรือ hard refresh (`Ctrl+Shift+R`) |

✅ เสร็จแล้วถ้า: `http://<IP>:<พอร์ต>` ออนไลน์, `/api/health` ขึ้น database ok และ deploy รอบสองได้
