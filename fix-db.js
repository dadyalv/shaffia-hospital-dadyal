const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log("Fixing Appointment table constraints...");
  
  try {
    // 1. Rename existing table
    await prisma.$executeRawUnsafe(`ALTER TABLE Appointment RENAME TO Appointment_old;`);
    
    // 2. Create new table without Foreign Key constraints on doctorId (or make them optional)
    await prisma.$executeRawUnsafe(`
      CREATE TABLE "Appointment" (
        "id" TEXT NOT NULL PRIMARY KEY,
        "patientId" TEXT,
        "patientName" TEXT,
        "doctorId" TEXT NOT NULL,
        "dateTime" DATETIME NOT NULL,
        "status" TEXT NOT NULL DEFAULT 'PENDING',
        "type" TEXT NOT NULL,
        "notes" TEXT,
        "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" DATETIME NOT NULL
      );
    `);

    // 3. Copy data from old to new
    await prisma.$executeRawUnsafe(`
      INSERT INTO Appointment (id, patientId, patientName, doctorId, dateTime, status, type, notes, createdAt, updatedAt)
      SELECT id, patientId, patientName, doctorId, dateTime, status, type, notes, createdAt, updatedAt FROM Appointment_old;
    `);

    // 4. Drop old table
    await prisma.$executeRawUnsafe(`DROP TABLE Appointment_old;`);

    console.log("Success: Appointment table modernized.");
  } catch (e) {
    console.error("Migration failed:", e.message);
    // Cleanup if partially failed
    try { await prisma.$executeRawUnsafe(`DROP TABLE IF EXISTS Appointment;`); } catch(err){}
    try { await prisma.$executeRawUnsafe(`ALTER TABLE Appointment_old RENAME TO Appointment;`); } catch(err){}
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
