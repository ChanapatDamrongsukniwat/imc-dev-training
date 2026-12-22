"use client";

import { useActionState } from "react";
import { register, type RegisterState } from "./actions";

const input = "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-navy focus:outline-none";

export default function RegisterForm({ courseId, slug }: { courseId: number; slug: string }) {
  const [state, action, pending] = useActionState<RegisterState, FormData>(register, null);

  if (state?.ok) {
    return <p className="mt-4 rounded-lg bg-green-50 p-4 text-green-800">{state.message}</p>;
  }

  return (
    <form action={action} className="mt-4 space-y-4">
      <input type="hidden" name="courseId" value={courseId} />
      <input type="hidden" name="slug" value={slug} />
      <label className="block text-sm">
        ชื่อ-นามสกุล
        <input name="fullName" required className={input} />
      </label>
      <label className="block text-sm">
        อีเมล
        <input name="email" type="email" required className={input} />
      </label>
      <label className="block text-sm">
        เบอร์โทร (ไม่บังคับ)
        <input name="phone" type="tel" inputMode="tel" className={input} />
      </label>
      <label className="block text-sm">
        หน่วยงาน (ไม่บังคับ)
        <input name="organization" className={input} />
      </label>
      {state && !state.ok && <p className="text-sm text-red-700">{state.message}</p>}
      <button
        disabled={pending}
        className="w-full rounded-lg bg-navy px-4 py-2 font-semibold text-white hover:bg-navy/90 disabled:opacity-60"
      >
        {pending ? "กำลังส่ง…" : "ลงทะเบียน"}
      </button>
    </form>
  );
}
