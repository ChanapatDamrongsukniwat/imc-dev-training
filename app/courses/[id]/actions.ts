"use server";

import { revalidatePath } from "next/cache";
import { createRegistration } from "@/lib/registrations";

export type RegisterState = { ok: boolean; message: string } | null;

// รับข้อมูลจากฟอร์มลงทะเบียน
export async function register(_prev: RegisterState, form: FormData): Promise<RegisterState> {
  const courseId = Number(form.get("courseId"));
  const slug = String(form.get("slug") ?? "");
  const fullName = String(form.get("fullName") ?? "").trim();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const organization = String(form.get("organization") ?? "").trim() || null;
  const phone = String(form.get("phone") ?? "").trim() || null;

  if (!fullName || !email.includes("@")) {
    return { ok: false, message: "กรอกชื่อและอีเมลให้ถูกต้อง" };
  }

  try {
    await createRegistration({ courseId, fullName, email, organization, phone });
  } catch (err) {
    // 23505 = ข้อมูลซ้ำ (อีเมลนี้สมัครคอร์สนี้ไปแล้ว)
    if ((err as { code?: string }).code === "23505") {
      return { ok: false, message: "อีเมลนี้ลงทะเบียนหลักสูตรนี้ไปแล้ว" };
    }
    console.error("register failed:", err);
    return { ok: false, message: "ลงทะเบียนไม่สำเร็จ ลองใหม่อีกครั้ง" };
  }

  revalidatePath(`/courses/${slug}`);
  return { ok: true, message: "ลงทะเบียนเรียบร้อย แล้วพบกันในวันอบรม" };
}
