import { PrismaClient, Role } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await hash("ChangeMe123!", 10);

  await prisma.user.upsert({
    where: { email: "admin@riskgen.local" },
    update: {},
    create: { email: "admin@riskgen.local", name: "System Admin", role: Role.ADMIN, passwordHash }
  });

  await prisma.department.createMany({
    data: [
      { code: "OPS", name: "Operations" },
      { code: "HSE", name: "Health & Safety" },
      { code: "ENG", name: "Engineering" }
    ],
    skipDuplicates: true
  });

  await prisma.hazard.createMany({
    data: [
      { code: "HZ001", name: "Slips, trips and falls", description: "Common walk path hazard" },
      { code: "HZ002", name: "Electrical contact", description: "Exposure to live circuits" }
    ],
    skipDuplicates: true
  });

  await prisma.controlMeasure.createMany({
    data: [
      { code: "CM001", name: "Permit to Work", category: "Administrative" },
      { code: "CM002", name: "LOTO", category: "Engineering" }
    ],
    skipDuplicates: true
  });

  await prisma.riskMatrixSetting.createMany({
    data: [
      { scoreMin: 1, scoreMax: 4, ratingLabel: "LOW", ratingColor: "#22c55e", actionGuidance: "Monitor" },
      { scoreMin: 5, scoreMax: 9, ratingLabel: "MEDIUM", ratingColor: "#f59e0b", actionGuidance: "Review controls" },
      { scoreMin: 10, scoreMax: 16, ratingLabel: "HIGH", ratingColor: "#f97316", actionGuidance: "Escalate" },
      { scoreMin: 17, scoreMax: 25, ratingLabel: "EXTREME", ratingColor: "#ef4444", actionGuidance: "Stop work" }
    ],
    skipDuplicates: true
  });
}

main().finally(async () => {
  await prisma.$disconnect();
});
