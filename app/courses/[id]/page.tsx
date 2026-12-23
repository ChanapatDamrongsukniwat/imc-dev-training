import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, User, Users } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import RegisterForm from "./RegisterForm";
import { getCourse } from "@/lib/courses";
import { thaiDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const course = await getCourse(id);
  if (!course) notFound();

  const canRegister = course.status === "open" || course.status === "almost_full";

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_380px]">
      <section>
        <Link href="/" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-navy">
          <ArrowLeft className="size-4" /> หลักสูตรทั้งหมด
        </Link>
        <div className="mt-4">
          <StatusBadge status={course.status} />
        </div>
        <h1 className="mt-3 text-2xl font-semibold text-navy">{course.title}</h1>
        <p className="mt-2 text-slate-600">{course.summary}</p>
        <ul className="mt-6 space-y-2 text-slate-700">
          <li className="flex items-center gap-2"><CalendarDays className="size-4" /> {thaiDate(course.startDate)}</li>
          <li className="flex items-center gap-2"><MapPin className="size-4" /> {course.location}</li>
          <li className="flex items-center gap-2"><User className="size-4" /> วิทยากร: {course.instructor}</li>
          <li className="flex items-center gap-2">
            <Users className="size-4" /> รับ {course.capacity} คน · สมัครแล้ว {course.registered}
            {course.status !== "closed" && ` · เหลือ ${course.seatsLeft} ที่นั่ง`}
          </li>
        </ul>
      </section>

      <aside className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-lg font-semibold text-navy">ลงทะเบียน</h2>
        {canRegister ? (
          <RegisterForm courseId={course.id} slug={course.slug} />
        ) : (
          <p className="mt-3 text-slate-500">หลักสูตรนี้ไม่เปิดรับสมัครแล้ว</p>
        )}
      </aside>
    </div>
  );
}
