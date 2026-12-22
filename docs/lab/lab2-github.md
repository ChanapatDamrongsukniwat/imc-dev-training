# Lab 2 · ส่งงานเข้า main ด้วย PR (45 นาที)

```
main ──●───────────────●──
        \             /   ← merge ผ่าน PR (CI ต้องเขียว)
         feat/pp-fix-sort
```
กติกาเดียว: **ทำงานบน `feat/*` เสมอ แล้วเปิด PR เข้า `main`**

> ตัวอย่างในหน้านี้เป็นของ pp — mew เปลี่ยน `pp` เป็น `mew`

## 1. แยก branch (งานที่แก้ไว้ใน Lab 1 ติดมาด้วย)

```bash
git switch -c feat/pp-fix-sort
git status
```
แดง = ไฟล์ที่แก้แต่ยังไม่ add · ไม่เห็น `.env` ในรายการ = ถูกแล้ว (`.gitignore` กันไว้)

## 2. Commit ทีละเรื่อง

```bash
git add app/ components/ lib/
git commit -m "fix: เรียงหลักสูตรตามวันที่เริ่ม"

git add db/seed.sql
git commit -m "feat: เพิ่มหลักสูตรของ pp"

git log --oneline -3
```
> รูปแบบข้อความที่ทีมใช้: `fix: ...` แก้ bug · `feat: ...` ของใหม่

ใน VS Code ทำแบบกดก็ได้: แท็บ **Source Control** → `+` ที่ไฟล์ → พิมพ์ข้อความ → **Commit**

## 3. Push

```bash
git push -u origin feat/pp-fix-sort
```
ครั้งแรกจะมีหน้าต่างให้ login GitHub → อนุญาต

## 4. เปิด PR

1. บน GitHub กด **Compare & pull request** · `base: main` ← `compare: feat/pp-fix-sort`
2. ในช่องรายละเอียดพิมพ์ `Fixes #4` (เลข issue ของเรา) → merge แล้ว issue ปิดเอง
3. แปะเช็กลิสต์ทดสอบจาก Lab 1 · เลือก **Reviewer** เป็นเพื่อน → **Create pull request**
4. รอดูกล่อง **ci** ด้านล่าง PR: lint → typecheck → build ต้องขึ้น ✓ เขียว
   แดง? กด **Details** ดู error → วางให้ Claude → แก้ → commit → push → CI รันใหม่เอง

## 5. Review งานเพื่อน

`main` ตั้งไว้ว่า **ต้องมีคน Approve 1 คน** ถึงจะ merge ได้ (approve PR ตัวเองไม่ได้) → pp review ของ mew · mew review ของ pp

แท็บ **Files changed** → อ่านทีละไฟล์ (ไม่เข้าใจตรงไหน คลิก `+` ข้างบรรทัดแล้วถามได้) → **Review changes** → **Approve** (หรือ **Request changes** พร้อมเหตุผล)

ดูอะไรบ้าง: แก้ตรงกับ issue ไหม · มีไฟล์ที่ไม่เกี่ยวติดมาไหม · ลองทำตามเช็กลิสต์ใน PR ดู

## 6. Merge แล้วอัปเดตเครื่อง

รอเพื่อน Approve + CI เขียว → ปุ่ม **Merge pull request** ถึงจะกดได้ → กด → **Delete branch** แล้วในเครื่อง:
```bash
git switch main
git pull origin main
```

## 🔥 PR ขึ้นว่า "This branch has conflicts"

ทั้งสองคนเพิ่มหลักสูตรต่อท้าย `db/seed.sql` ตรงเดียวกัน → คนที่ merge ทีหลังจะเจอแน่นอน (ตั้งใจให้ได้ฝึก)

```bash
git switch feat/pp-fix-sort
git pull origin main          # ดึง main ล่าสุดมารวม → CONFLICT
```
เปิด `db/seed.sql` ใน VS Code → กด **Accept Both Changes** (เก็บหลักสูตรของทุกคน) → เช็กว่า SQL ยังถูก (คอมมา / `;`) แล้ว
```bash
npm run db:seed               # ลองว่า SQL ยังรันได้
git add db/seed.sql
git commit -m "fix: แก้ conflict กับ main"
git push
```

## ปัญหาที่เจอบ่อย

| อาการ | แก้ |
|---|---|
| เผลอ commit บน main | `git switch -c feat/<ชื่อ>-xxx` ย้ายงานไป branch ใหม่ แล้ว push branch นั้น |
| `rejected ... fetch first` | `git pull origin <branch>` ก่อนแล้วค่อย push |
| `Permission denied` | ยังไม่ได้กด Accept คำเชิญ collaborator |
| CI แดงที่ lint | รัน `npm run lint` ในเครื่องดู error เดียวกัน |

✅ เสร็จแล้วถ้า: PR ถูก merge (CI เขียว), issue ปิดอัตโนมัติ และ review PR เพื่อน 1 อัน
