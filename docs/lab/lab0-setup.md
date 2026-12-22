# Lab 0 · เช็กเครื่อง (10 นาที)

เปิด VS Code → Terminal › New Terminal แล้วรัน:

```bash
git --version
node -v          # ต้อง 20.9 ขึ้นไป
claude --version
```
ขึ้นเลขเวอร์ชันครบ = พร้อม · ไม่ขึ้น → บอกคนสอน

ตั้งชื่อคน commit (ครั้งเดียวต่อเครื่อง ใช้อีเมลเดียวกับ GitHub):
```bash
git config --global user.name "ชื่อเล่น นามสกุล"
git config --global user.email "อีเมล GitHub"
```

## ข้อมูลของเรา (คนสอนส่งให้ทางแชต)

| | pp | mew |
|---|---|---|
| repo | https://github.com/ChanapatDamrongsukniwat/imc-dev-training | ← |
| SSH | `ssh imc@101.44.63.21` | ← |
| พอร์ต PM2 / Docker | 4101 / 4201 | 4102 / 4202 |
| `DATABASE_URL` ในเครื่อง (dev) | postgres://imc_pp:…@101.44.63.21:5440/imc_pp_dev | postgres://imc_mew:…@101.44.63.21:5440/imc_mew_dev |
| `DATABASE_URL` บน VM | postgres://imc_pp:…@10.10.10.10:5440/imc_pp | postgres://imc_mew:…@10.10.10.10:5440/imc_mew |
| issue ที่ได้ | #1 + #3 | #2 + #4 |

> `DATABASE_URL` มีรหัสผ่าน DB อยู่ข้างใน — ใส่ในไฟล์ `.env` เท่านั้น ห้าม commit ห้ามวางใน prompt
> ในเครื่องตัวเองต่อ DB ผ่าน IP สาธารณะ (`101.44.63.21`) · บน VM ต่อผ่าน IP ภายใน (`10.10.10.10`)

ลองว่าต่อ DB ได้ (PowerShell):
```powershell
Test-NetConnection 101.44.63.21 -Port 5440
```
ต้องขึ้น `TcpTestSucceeded : True` · ขึ้น False → บอกคนสอน (IP เน็ตที่ใช้อาจยังไม่ได้รับอนุญาต)

✅ เสร็จแล้วถ้า: 3 คำสั่งขึ้นเลขเวอร์ชัน และต่อพอร์ต 5440 ได้
