// วันที่แบบไทย เช่น 20 ม.ค. 2570
export function thaiDate(d: Date): string {
  return d.toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" });
}
