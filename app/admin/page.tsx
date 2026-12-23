import { listCourses } from "@/lib/courses";
import { listRegistrations } from "@/lib/registrations";
import { thaiDate } from "@/lib/format";

export const dynamic = "force-dynamic";

// หน้าผู้ดูแล: จำนวนผู้สมัครแต่ละหลักสูตร + รายชื่อผู้สมัครล่าสุด
// (งานจริงต้องมี login — แอปตัวอย่างนี้ยังไม่มี)
export default async function AdminPage() {
  const [courses, rows] = await Promise.all([listCourses(), listRegistrations()]);

  return (
    <>
      <h1 className="text-2xl font-semibold text-navy">ผู้ดูแล</h1>

      <h2 className="mt-6 text-lg font-semibold text-navy">จำนวนผู้สมัครแต่ละหลักสูตร</h2>
      <div className="mt-3 overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="px-4 py-3">หลักสูตร</th>
              <th className="px-4 py-3">วันที่อบรม</th>
              <th className="px-4 py-3">สมัครแล้ว / รับ</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id} className="border-t border-slate-100">
                <td className="px-4 py-3">{c.title}</td>
                <td className="whitespace-nowrap px-4 py-3">{thaiDate(c.startDate)}</td>
                <td className="whitespace-nowrap px-4 py-3">
                  <span className="font-semibold text-navy">{c.registered}</span> / {c.capacity} คน
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-8 text-lg font-semibold text-navy">ผู้สมัครล่าสุด</h2>
      <p className="mt-1 text-slate-600">ทั้งหมด {rows.length} รายการ</p>

      <div className="mt-3 overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="px-4 py-3">วันที่สมัคร</th>
              <th className="px-4 py-3">ชื่อ</th>
              <th className="px-4 py-3">อีเมล</th>
              <th className="px-4 py-3">หน่วยงาน</th>
              <th className="px-4 py-3">หลักสูตร</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-slate-100">
                <td className="whitespace-nowrap px-4 py-3">{thaiDate(r.createdAt)}</td>
                <td className="px-4 py-3">{r.fullName}</td>
                <td className="px-4 py-3">{r.email}</td>
                <td className="px-4 py-3">{r.organization ?? "-"}</td>
                <td className="px-4 py-3">{r.courseTitle}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
