import type { CourseStatus } from "@/lib/courses";

const LABELS: Record<CourseStatus, string> = {
  open: "เปิดรับสมัคร",
  almost_full: "ใกล้เต็ม",
  full: "เต็มแล้ว",
  closed: "ปิดรับสมัคร",
};

// สีของแต่ละสถานะ
const STYLES: Record<string, string> = {
  OPEN: "bg-green-100 text-green-800",
  ALMOST_FULL: "bg-amber-100 text-amber-800",
  FULL: "bg-red-100 text-red-800",
  CLOSED: "bg-slate-200 text-slate-600",
};

export default function StatusBadge({ status }: { status: CourseStatus }) {
  const style = STYLES[status] ?? "bg-slate-100 text-slate-500";
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${style}`}>
      {LABELS[status]}
    </span>
  );
}
