"use client";

import { useFormState, useFormStatus } from "react-dom";
import { login, type ActionState } from "@/app/actions";

export function LoginForm() {
  const [state, action] = useFormState(login, {});
  return (
    <form action={action} className="mt-7 space-y-4">
      <label className="block"><span className="field-label">نام کاربری</span><input name="username" required autoComplete="username" className="cyber-input w-full rounded-xl px-3 py-3 text-sm outline-none" /></label>
      <label className="block"><span className="field-label">رمز عبور</span><input name="password" type="password" required autoComplete="current-password" className="cyber-input w-full rounded-xl px-3 py-3 text-sm outline-none" /></label>
      {state.error && <p className="text-sm text-red-400">{state.error}</p>}
      {state.success && <p className="text-sm text-emerald-400">{state.success}</p>}
      <Submit />
    </form>
  );
}

function Submit() {
  const { pending } = useFormStatus();
  return <button disabled={pending} className="w-full rounded-xl bg-amber-400 px-4 py-3 font-black text-slate-950 disabled:opacity-60">{pending ? "در حال ورود..." : "ورود به پنل"}</button>;
}
