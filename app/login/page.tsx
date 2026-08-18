import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="cyber-panel w-full max-w-md rounded-3xl p-7">
        <div className="brand-mark mb-5">✦</div>
        <p className="section-kicker">NEODENT / ADMIN ACCESS</p>
        <h1 className="mt-2 text-3xl font-black text-white">ورود مدیر</h1>
        <p className="mt-2 text-sm leading-7 text-slate-400">برای مدیریت پرونده‌های ارتودنسی وارد شوید.</p>
        <LoginForm />
      </div>
    </main>
  );
}
