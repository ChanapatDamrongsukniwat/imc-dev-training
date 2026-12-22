import "server-only";

import { db } from "@/lib/db";

export type Registration = {
  id: number;
  fullName: string;
  email: string;
  organization: string | null;
  phone: string | null;
  courseTitle: string;
  createdAt: Date;
};

export async function createRegistration(input: {
  courseId: number;
  fullName: string;
  email: string;
  organization: string | null;
  phone: string | null;
}) {
  await db().query(
    `INSERT INTO registrations (course_id, full_name, email, organization, phone)
     VALUES ($1, $2, $3, $4, $5)`,
    [input.courseId, input.fullName, input.email, input.organization, input.phone]
  );
}

// ผู้สมัครล่าสุด (หน้า admin)
export async function listRegistrations(limit = 100): Promise<Registration[]> {
  const { rows } = await db().query(
    `SELECT r.id, r.full_name, r.email, r.organization, r.phone, r.created_at, c.title AS course_title
     FROM registrations r
     JOIN courses c ON c.id = r.course_id
     ORDER BY r.created_at DESC, r.id DESC
     LIMIT $1`,
    [limit]
  );
  return rows.map((r) => ({
    id: r.id,
    fullName: r.full_name,
    email: r.email,
    organization: r.organization,
    phone: r.phone,
    courseTitle: r.course_title,
    createdAt: r.created_at,
  }));
}
