import "server-only";

import { db } from "@/lib/db";

export type CourseStatus = "open" | "almost_full" | "full" | "closed";

export type Course = {
  id: number;
  slug: string;
  title: string;
  summary: string;
  instructor: string;
  location: string;
  startDate: Date;
  capacity: number;
  registered: number;
  seatsLeft: number;
  status: CourseStatus;
};

type CourseRow = {
  id: number;
  slug: string;
  title: string;
  summary: string;
  instructor: string;
  location: string;
  start_date: Date;
  capacity: number;
  is_open: boolean;
  registered: string; // COUNT() ของ pg ส่งกลับมาเป็น string
};

const SELECT_COURSES = `
  SELECT c.*, COUNT(r.id) AS registered
  FROM courses c
  LEFT JOIN registrations r ON r.course_id = c.id
`;

function toCourse(row: CourseRow): Course {
  const registered = Number(row.registered);
  const seatsLeft = Math.max(row.capacity - registered, 0);

  let status: CourseStatus = "open";
  const started = row.start_date.getTime() < Date.now();
  if (!row.is_open || started) status = "closed";
  else if (seatsLeft === 0) status = "full";
  else if (seatsLeft <= 5) status = "almost_full";

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    instructor: row.instructor,
    location: row.location,
    startDate: row.start_date,
    capacity: row.capacity,
    registered,
    seatsLeft,
    status,
  };
}

// คอร์สทั้งหมด: ใกล้ถึงวันเริ่มขึ้นก่อน ที่เริ่มไปแล้วอยู่ท้าย
export async function listCourses(): Promise<Course[]> {
  const { rows } = await db().query<CourseRow>(
    `${SELECT_COURSES} GROUP BY c.id ORDER BY (c.start_date < now()), c.start_date`
  );
  return rows.map(toCourse);
}

export async function getCourse(slug: string): Promise<Course | null> {
  const { rows } = await db().query<CourseRow>(
    `${SELECT_COURSES} WHERE c.slug = $1 GROUP BY c.id`,
    [slug]
  );
  return rows[0] ? toCourse(rows[0]) : null;
}
