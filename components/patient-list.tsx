import { markCallDone, markTreatmentStarted } from "@/app/actions";

type Patient = {
  id: string; name: string; phone: string; treatment: string;
  notes: string | null; nextCallDate: Date | null; callSubject: string | null;
  treatmentStartedAt: Date | null;
};

function formatDate(date: Date | null) {
  if (!date) return "بدون تاریخ";
  return new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "long", day: "numeric" }).format(date);
}

export function PatientList({ patients, reminders = false, admin = false }: { patients: Patient[]; reminders?: boolean; admin?: boolean }) {
  return (
    <section className="cyber-panel rounded-3xl p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-white">{reminders ? "ماموریت‌های امروز" : "آرشیو بیماران"}</h2>
          <p className="mt-1 text-sm text-slate-400">{reminders ? "تماس‌های معوق و برنامه‌ریزی‌شده برای پیگیری." : "فهرست پرونده‌های فعال ارتودنسی."}</p>
        </div>
        <span className="tag-cyan rounded-full px-3 py-1 text-sm font-bold">{patients.length}</span>
      </div>
      {patients.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 px-4 py-8 text-center text-sm text-slate-500">{reminders ? "هیچ تماس معوقی وجود ندارد؛ همه‌چیز تحت کنترل است." : "هنوز پرونده‌ای ثبت نشده است."}</div>
      ) : (
        <div className="space-y-3">
          {patients.map((patient) => (
            <article key={patient.id} className="patient-row flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold text-white">{patient.name}</h3>
                  <span className="tag-cyan rounded-full px-2 py-0.5 text-xs">{patient.treatment}</span>
                  {patient.treatmentStartedAt && <span className="tag-green rounded-full px-2 py-0.5 text-xs">درمان شروع شد</span>}
                </div>
                <p className="mt-1 text-sm text-slate-400">{patient.phone}</p>
                {patient.treatmentStartedAt && <p className="mt-2 text-sm text-emerald-200">شروع درمان: {formatDate(patient.treatmentStartedAt)}</p>}
                {(patient.callSubject || patient.nextCallDate) && <p className="mt-2 text-sm text-cyan-100">{patient.callSubject || "پیگیری درمان"} · {formatDate(patient.nextCallDate)}</p>}
                {patient.notes && <p className="mt-1 truncate text-xs text-slate-500">{patient.notes}</p>}
              </div>
              <div className="flex flex-wrap gap-2">
                {admin && !patient.treatmentStartedAt && <form action={markTreatmentStarted.bind(null, patient.id)}><button className="start-button whitespace-nowrap rounded-lg px-3 py-2 text-sm font-bold">شروع درمان</button></form>}
                {admin && reminders && <form action={markCallDone.bind(null, patient.id)}><button className="done-button whitespace-nowrap rounded-lg px-3 py-2 text-sm font-bold">تماس انجام شد ✓</button></form>}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
