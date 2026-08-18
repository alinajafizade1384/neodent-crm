import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "نئودنت | مدیریت ارتودنسی",
  description: "داشبورد هوشمند مدیریت بیماران ارتودنسی"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
