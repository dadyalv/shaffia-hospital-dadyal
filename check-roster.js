const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
  try {
    const roster = await prisma.$queryRaw`SELECT name, role, status FROM DutyStatus WHERE role = 'DOCTOR'`;
    console.log(JSON.stringify(roster, null, 2));
  } catch (e) {
    console.error(e);
  } finally {
    await prisma.$disconnect();
  }
}

check();
