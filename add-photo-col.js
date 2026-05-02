const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function fix() {
  try {
    console.log("Adding profilePhoto column to DutyStatus...");
    await prisma.$executeRaw`ALTER TABLE DutyStatus ADD COLUMN profilePhoto TEXT`;
    console.log("Success!");
  } catch (e) {
    console.error("Failed:", e.message);
  } finally {
    await prisma.$disconnect();
  }
}

fix();
