import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.patient.create({
    data: {
      name: "Demo Patient",
      phone: "+1 555 000 0000",
      treatment: "Orthodontics",
      callSubject: "Initial consultation follow-up",
      nextCallDate: new Date()
    }
  });
}

main().finally(() => prisma.$disconnect());
