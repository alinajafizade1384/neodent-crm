"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createSession, destroySession, isAdminCredentials, requireAdmin } from "@/lib/auth";

export type ActionState = {
  error?: string;
  success?: string;
};

export async function login(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!isAdminCredentials(username, password)) {
    return { error: "نام کاربری یا رمز عبور اشتباه است." };
  }
  createSession();
  redirect("/");
}

export async function logout() {
  destroySession();
  redirect("/");
}

function parseDate(value: FormDataEntryValue | null) {
  if (!value || typeof value !== "string" || !value.trim()) return null;
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

export async function createPatient(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    requireAdmin();
  } catch {
    return { error: "فقط مدیر می‌تواند بیمار جدید ثبت کند." };
  }
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();
  const callSubject = String(formData.get("callSubject") ?? "").trim();
  const nextCallDate = parseDate(formData.get("nextCallDate"));

  if (!name || !phone) {
    return { error: "نام بیمار و شماره تماس الزامی است." };
  }

  await prisma.patient.create({
    data: {
      name,
      phone,
      treatment: "Orthodontics",
      notes: notes || null,
      callSubject: callSubject || null,
      nextCallDate
    }
  });

  revalidatePath("/");
  return { success: "بیمار با موفقیت ثبت شد." };
}

export async function getPatients() {
  return prisma.patient.findMany({ orderBy: { createdAt: "desc" } });
}

export async function getTodaysReminders() {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const endOfToday = new Date(startOfToday);
  endOfToday.setDate(endOfToday.getDate() + 1);

  return prisma.patient.findMany({
    where: {
      callStatus: "PENDING",
      nextCallDate: { lt: endOfToday }
    },
    orderBy: { nextCallDate: "asc" }
  });
}

export async function markCallDone(id: string) {
  requireAdmin();
  await prisma.patient.update({
    where: { id },
    data: { callStatus: "DONE" }
  });
  revalidatePath("/");
}

export async function markTreatmentStarted(id: string) {
  requireAdmin();
  await prisma.patient.update({
    where: { id },
    data: { treatmentStartedAt: new Date() }
  });
  revalidatePath("/");
}
