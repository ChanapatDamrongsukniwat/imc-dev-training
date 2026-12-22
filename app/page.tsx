import CourseCard from "@/components/CourseCard";
import { listCourses } from "@/lib/courses";

// ดึงข้อมูลจาก DB ทุกครั้งที่เปิดหน้า
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const courses = await listCourses();

  return (
    <>
      <h1 className="text-2xl font-semibold text-navy">หลักสูตรที่เปิดอบรม</h1>
      <p className="mt-1 text-slate-600">เลือกหลักสูตรแล้วกดเข้าไปลงทะเบียน</p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </div>
      {courses.length === 0 && <p className="mt-6 text-slate-500">ยังไม่มีหลักสูตร</p>}
    </>
  );
}
