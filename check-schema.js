const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const result = await prisma.$queryRawUnsafe(`PRAGMA table_info(Appointment);`);
  console.log("Table Info (Appointment):", JSON.stringify(result, (key, value) =>
    typeof value === 'bigint' ? value.toString() : value, 2));
  
  const foreignKeys = await prisma.$queryRawUnsafe(`PRAGMA foreign_key_list(Appointment);`);
  console.log("Foreign Keys (Appointment):", JSON.stringify(foreignKeys, (key, value) =>
    typeof value === 'bigint' ? value.toString() : value, 2));
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
