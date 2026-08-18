"use client";

import { useFormState, useFormStatus } from "react-dom";
import { createPatient, type ActionState } from "@/app/actions";

export function AddPatientForm() {
  const [state, formAction] = useFormState(createPatient, {} as ActionState);
  return <section className="cyber-panel h-fit rounded-3xl p-6">
    <div className="mb-6"><div className="icon-box mb-4">⌁</div><p className="section-kicker">NEW PATIENT / ۰۰۱</p><h2 className="mt-2 text-xl font-black text-white">ثبت پرونده جدید</h2><p className="mt-2 text-sm leading-6 text-slate-400">اطلاعات بیمار را وارد کنید تا مسیر درمان شروع شود.</p></div>
    <form action={formAction} className="space-y-4">
      <Field label="نام و نام خانوادگی" name="name" placeholder="مثلاً: سارا محمدی" required />
      <Field label="شماره تماس" name="phone" type="tel" placeholder="مثلاً: ۰۹۱۲۱۲۳۴۵۶۷" required />
      <Field label="تاریخ تماس بعدی" name="nextCallDate" type="date" />
      <Field label="موضوع پیگیری" name="callSubject" placeholder="مثلاً: بررسی فیت ریتینر" />
      <label className="block"><span className="field-label">یادداشت درمانگر</span><textarea name="notes" rows={3} placeholder="یادداشت‌های مهم بیمار..." className="cyber-input w-full resize-none rounded-xl px-3 py-2.5 text-sm outline-none transition" /></label>
      {state.error && <p className="text-sm text-red-400">{state.error}</p>}{state.success && <p className="text-sm text-emerald-400">{state.success}</p>}<SubmitButton />
    </form>
  </section>;
}
function SubmitButton() { const { pending } = useFormStatus(); return <button disabled={pending} className="w-full rounded-xl bg-cyan-400 px-4 py-3 text-sm font-black text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60">{pending ? "در حال ثبت..." : "ثبت بیمار در سیستم"}</button>; }
function Field({ label, name, type = "text", placeholder, required }: { label: string; name: string; type?: string; placeholder?: string; required?: boolean }) { return <label className="block"><span className="field-label">{label}</span><input name={name} type={type} placeholder={placeholder} required={required} className="cyber-input w-full rounded-xl px-3 py-2.5 text-sm outline-none transition" /></label>; }
