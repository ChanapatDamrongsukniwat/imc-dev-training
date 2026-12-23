import Link from "next/link";
import { CalendarDays, MapPin, Users } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import type { Course } from "@/lib/courses";
import { thaiDate } from "@/lib/format";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="flex flex-col gap-3 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md"
    >
      <StatusBadge status={course.status} />
      <h2 className="text-lg font-semibold text-navy">{course.title}</h2>
      <p className="text-sm text-slate-600">{course.summary}</p>
      <ul className="mt-auto space-y-1 text-sm text-slate-600">
        <li className="flex items-center gap-2">
          <CalendarDays className="size-4" /> {thaiDate(course.startDate)}
        </li>
        <li className="flex items-center gap-2">
          <MapPin className="size-4" /> {course.location}
        </li>
        {/* ปิดรับแล้วไม่ต้องบอกที่นั่งเหลือ เดี๋ยวเข้าใจผิดว่ายังสมัครได้ */}
        {course.status !== "closed" && (
          <li className="flex items-center gap-2">
            <Users className="size-4" /> เหลือ {course.seatsLeft} ที่นั่ง
          </li>
        )}
      </ul>
    </Link>
  );
}
