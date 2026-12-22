import type { CourseStatus } from "@/lib/courses";

const LABELS: Record<CourseStatus, string> = {
  open: "เปิดรับสมัคร",
  almost_full: "ใกล้เต็ม",
  full: "เต็มแล้ว",
  closed: "ปิดรับสมัคร",
};

// สีของแต่ละสถานะ
const STYLES: Record<CourseStatus, string> = {
  open: "bg-green-100 text-green-800",
  almost_full: "bg-amber-100 text-amber-800",
  full: "bg-red-100 text-red-800",
  closed: "bg-slate-200 text-slate-600",
};

export default function StatusBadge({ status }: { status: CourseStatus }) {
  const style = STYLES[status];
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${style}`}>
      {LABELS[status]}
    </span>
  );
}
