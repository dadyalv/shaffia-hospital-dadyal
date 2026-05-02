const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcryptjs');
async function main() {
  const hashedPassword = await bcrypt.hash('dadyal123', 10);
  const id = Math.random().toString(36).substring(2, 15);
  const now = new Date().toISOString();

  try {
    await prisma.$executeRawUnsafe(`
      INSERT INTO User (id, email, password, name, role, createdAt, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, id, 'zahiddadyalv@gmail.com', hashedPassword, 'Master Admin', 'ADMIN', now, now);
    console.log("Master account created successfully via raw SQL.");
  } catch (e) {
    if (e.message.includes('unique constraint')) {
       await prisma.$executeRawUnsafe(`
        UPDATE User SET password = ? WHERE email = ?
      `, hashedPassword, 'zahiddadyalv@gmail.com');
      console.log("Master account updated successfully via raw SQL.");
    } else {
      console.error("Failed to create master account:", e);
    }
  }
}

main().finally(() => prisma.$disconnect());
