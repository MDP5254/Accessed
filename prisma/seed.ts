import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Seed Super Admin
  const passwordHash = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.upsert({
    where: { username: "superadmin" },
    update: {},
    create: {
      employeeNumber: "EMP-001",
      fullName: "System Admin",
      email: "admin@company.com",
      username: "superadmin",
      passwordHash,
      role: "SUPER_ADMIN",
      jobTitle: "Administrator",
      department: "IT",
    },
  });
  console.log(`Upserted Super Admin: ${admin.username}`);

  // Seed Financial Years
  await prisma.financialYear.upsert({
    where: { fyCode: "FY 2024" },
    update: {},
    create: {
      fyCode: "FY 2024",
      startDate: new Date("2024-01-01"),
      endDate: new Date("2024-12-31"),
      isActive: true,
    },
  });

  await prisma.financialYear.upsert({
    where: { fyCode: "FY 2025" },
    update: {},
    create: {
      fyCode: "FY 2025",
      startDate: new Date("2025-01-01"),
      endDate: new Date("2025-12-31"),
      isActive: true,
    },
  });

  // Seed Task Statuses
  const statuses = [
    { code: "NEW", name: "New" },
    { code: "ASSIGNED", name: "Assigned" },
    { code: "ACCEPTED", name: "Accepted" },
    { code: "IN_PROGRESS", name: "In Progress" },
    { code: "PENDING_INFO", name: "Pending Info" },
    { code: "READY_FOR_REVIEW", name: "Ready for Review" },
    { code: "UNDER_REVIEW", name: "Under Review" },
    { code: "OPEN_POINTS_RAISED", name: "Open Points Raised" },
    { code: "OPEN_POINTS_RESP_PENDING", name: "Open Points Resp Pending" },
    { code: "REVIEW_COMPLETED", name: "Review Completed" },
    { code: "AUDIT_PENDING", name: "Audit Pending" },
    { code: "AUDIT_IN_PROGRESS", name: "Audit In Progress" },
    { code: "COMPLETED", name: "Completed" },
    { code: "ON_HOLD", name: "On Hold" },
    { code: "CANCELLED", name: "Cancelled" },
  ];

  for (const s of statuses) {
    await prisma.taskStatus.upsert({
      where: { code: s.code },
      update: {},
      create: s,
    });
  }
  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
