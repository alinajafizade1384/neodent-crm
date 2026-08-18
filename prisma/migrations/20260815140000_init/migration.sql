CREATE TABLE "patients" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "treatment" TEXT NOT NULL DEFAULT 'Orthodontics',
    "notes" TEXT,
    "nextCallDate" TIMESTAMP(3),
    "callSubject" TEXT,
    "callStatus" TEXT NOT NULL DEFAULT 'PENDING',
    "treatmentStartedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "patients_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "patients_nextCallDate_callStatus_idx" ON "patients"("nextCallDate", "callStatus");
