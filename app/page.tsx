import { AddPatientForm } from "@/components/add-patient-form";
import { PatientList } from "@/components/patient-list";
import { getPatients, getTodaysReminders } from "@/app/actions";
import { isAdmin } from "@/lib/auth";
import { logout } from "@/app/actions";

export default async function HomePage() {
  const [patients, reminders] = await Promise.all([getPatients(), getTodaysReminders()]);
  const admin = isAdmin();
  return (
    <main className="min-h-screen overflow-hidden">
      <div className="cyber-grid pointer-events-none fixed inset-0" />
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-8 sm:py-8">
        <header className="relative mb-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="brand-mark">✦</div>
              <div><p className="text-xs font-bold tracking-[0.28em] text-cyan-300">NEODENT / ORTHO</p><p className="text-[10px] tracking-[0.2em] text-slate-500">CLINIC OPERATING SYSTEM</p></div>
            </div>
            <p className="mb-2 text-sm font-semibold tracking-[0.18em] text-cyan-300">مرکز فرمان ارتودنسی</p>
            <h1 className="glow-text text-3xl font-black tracking-tight text-white sm:text-5xl">نبض لبخندها، <span className="text-cyan-300">در کنترل شما</span></h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">مدیریت هوشمند بیماران، پیگیری تماس‌ها و ساختن لبخندهای آینده در یک داشبورد.</p>
          </div>
          <div className="stat-card"><div className="flex items-center justify-between gap-10"><div><p className="text-xs text-slate-400">کل پرونده‌ها</p><p className="mt-1 text-4xl font-black text-white">{patients.length.toString().padStart(2, "0")}</p></div><div className="pulse-orb">+</div></div><div className="mt-3 flex items-center justify-between text-[11px]"><span className="text-cyan-300">● سیستم آنلاین و آماده</span>{admin ? <form action={logout}><button className="text-amber-300 hover:text-white">خروج مدیر</button></form> : <a href="/login" className="text-amber-300 hover:text-white">ورود مدیر</a>}</div></div>
        </header>
        <div className="relative grid gap-6 lg:grid-cols-[360px_1fr]">
          {admin ? <AddPatientForm /> : <div className="cyber-panel h-fit rounded-3xl p-6"><p className="section-kicker">READ ONLY / VIEWER</p><h2 className="mt-2 text-xl font-black text-white">حالت مشاهده</h2><p className="mt-2 text-sm leading-7 text-slate-400">برای ثبت بیمار، شروع درمان یا تغییر وضعیت، مدیر باید وارد سیستم شود.</p><a href="/login" className="mt-5 inline-block rounded-xl bg-amber-400 px-4 py-3 text-sm font-black text-slate-950">ورود به پنل مدیر</a></div>}
          <div className="space-y-6"><PatientList patients={reminders} reminders admin={admin} /><PatientList patients={patients} admin={admin} /></div>
        </div>
      </div>
    </main>
  );
}
