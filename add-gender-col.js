const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  try {
    console.log("Adding gender column to User table...");
    await prisma.$executeRawUnsafe(`ALTER TABLE User ADD COLUMN gender TEXT;`);
    console.log("Success: User table updated.");
  } catch (e) {
    console.log("User table update failed (might already exist):", e.message);
  }

  try {
    console.log("Adding gender column to DutyStatus table...");
    await prisma.$executeRawUnsafe(`ALTER TABLE DutyStatus ADD COLUMN gender TEXT;`);
    console.log("Success: DutyStatus table updated.");
  } catch (e) {
    console.log("DutyStatus table update failed (might already exist):", e.message);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
