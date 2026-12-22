# Lab 4 · Deploy ด้วย Docker ทีละคำสั่ง (35 นาที)

แอปเดียวกัน แต่แพ็กเป็นกล่อง — ทำใน `~/class/<ชื่อ>/imc-dev-training` บน VM (SSH เข้าไปก่อน)

> `<ชื่อ>` = pp / mew · `<พอร์ต-docker>` = 4201 (pp) / 4202 (mew)
> `docker` บนเครื่องนี้คือ **Podman** ซึ่งใช้คำสั่งเดียวกับ Docker · `docker ps` จะเห็นกล่องของงานจริงด้วย — แตะได้แค่ `imc-<ชื่อ>`
> ทุกคำสั่งจะขึ้น `Emulate Docker CLI using podman...` = แค่บอกว่าใช้ Podman ไม่ใช่ error · ชื่อ image จะมี `localhost/` นำหน้า (เช่น `localhost/imc-dev-training-pp`) เป็นเรื่องปกติของ Podman

## 1. ดูสูตร

```bash
cat Dockerfile
```
อ่านคร่าวๆ พอ: `npm ci` → `npm run build` → `node server.js` (Next สร้างไฟล์นี้ให้ตอน build) — ขั้นตอนเดียวกับ Lab 3 แค่เขียนเป็นสูตร
สังเกต: ไม่มี `.env` ในกล่อง (`.dockerignore` กันไว้) — ความลับไม่ฝังใน image

## 2. Build image

```bash
docker build -t imc-dev-training-<ชื่อ> .
docker images | grep imc-dev-training-<ชื่อ>
```
`-t` = ตั้งชื่อ image · `.` = ใช้ Dockerfile ในโฟลเดอร์นี้
> ขึ้น `HEALTHCHECK is not supported for OCI image format` = Podman แจ้งว่าข้าม HEALTHCHECK ไม่ใช่ error · build ครั้งแรกโหลด node image ~1 นาที

## 3. Run container

```bash
docker run -d --name imc-<ชื่อ> -p <พอร์ต-docker>:3000 --env-file .env -e APP_NAME="IMC Training (Docker)" imc-dev-training-<ชื่อ>
```

| ส่วน | ความหมาย |
|---|---|
| `-d` | รันเบื้องหลัง |
| `--name imc-<ชื่อ>` | ตั้งชื่อ container |
| `-p <พอร์ต-docker>:3000` | พอร์ต VM : พอร์ตในกล่อง |
| `--env-file .env` | ส่ง `DATABASE_URL` ฯลฯ เข้าไปตอนรัน (ใช้ `.env` เดียวกับ PM2) |
| `-e APP_NAME=...` | ทับค่าเดียว |

เปิด `http://<IP>:<พอร์ต-docker>` → หัวเว็บเขียนว่า (Docker) และเห็นข้อมูลชุดเดียวกับเว็บ PM2 (DB เดียวกัน) ✅

## 4. ดูสถานะและ log

```bash
docker ps                               # ของเราต้องเป็น Up ...
curl localhost:<พอร์ต-docker>/api/health   # database ต้องเป็น "ok"
docker logs --since 10m imc-<ชื่อ>        # log 10 นาทีล่าสุด
```
อยากเข้าไปดูในกล่อง: `docker exec -it imc-<ชื่อ> sh` → `ls` → `exit`

> Docker จริงจะขึ้น `(healthy)` ต่อท้าย STATUS จาก HEALTHCHECK ใน Dockerfile · Podman ข้ามส่วนนี้ เราเลยเช็กด้วย `curl` แทน

## 5. อัปเดตเวอร์ชัน (หลัง merge PR ใหม่)

image เก่ามีโค้ดเก่าฝังอยู่ ต้อง **build ใหม่ แล้วเปลี่ยนกล่อง**

```bash
git pull origin main
docker build -t imc-dev-training-<ชื่อ> .
docker stop imc-<ชื่อ>
docker rm imc-<ชื่อ>
docker run -d --name imc-<ชื่อ> -p <พอร์ต-docker>:3000 --env-file .env imc-dev-training-<ชื่อ>
```

> งานจริงจะตามด้วย `docker image prune -f` ลบ image เก่า — **วันนี้ไม่ต้องรัน** เพราะจะลบของงานจริงไปด้วย คนสอนเก็บกวาดให้หลังคลาส

## 💡 ทางลัดที่ทีมใช้ในงานจริง (รู้ไว้ ไม่ต้องรันวันนี้)

5 บรรทัดในข้อ 5 ยุบเหลือบรรทัดเดียวด้วย `docker compose`:
```bash
git pull origin main && HOST_PORT=<พอร์ต-docker> docker compose -p <ชื่อ> up -d --build web
```
- `--build` **ห้ามลืม** ไม่งั้นได้โค้ดเก่า
- แก้ `.env` แล้ว ต้องเติม `--force-recreate` (แค่ restart ไม่โหลด env ใหม่)

## ปัญหาที่เจอบ่อย

| อาการ | แก้ |
|---|---|
| `address already in use` | `-p` ใช้พอร์ต Docker ของตัวเอง (42xx ไม่ใช่ 41xx) |
| `the container name "imc-<ชื่อ>" is already in use` | ลืม `docker rm imc-<ชื่อ>` |
| `ECONNREFUSED 127.0.0.1:5440` ใน log | `DATABASE_URL` ชี้ `localhost` — ในกล่อง localhost คือตัวกล่องเอง ใช้ `10.10.10.10` |

✅ เสร็จแล้วถ้า: `http://<IP>:<พอร์ต-docker>` ขึ้น (Docker), health ขึ้น database ok และอัปเดตเวอร์ชันใหม่ได้ 1 รอบ
