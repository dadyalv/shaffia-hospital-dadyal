const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcryptjs');

async function main() {
  console.log("Starting full raw SQL seed...");
  const hashedPassword = await bcrypt.hash('dadyal123', 10);
  const now = new Date().toISOString();

  // 1. Admin
  await prisma.$executeRaw`
    INSERT OR REPLACE INTO User (id, email, password, name, role, createdAt, updatedAt)
    VALUES ('550e8400-e29b-41d4-a716-446655440000', 'zahiddadyalv@gmail.com', ${hashedPassword}, 'Master Admin', 'ADMIN', ${now}, ${now})
  `;

  // 2. Patient
  await prisma.$executeRaw`
    INSERT OR REPLACE INTO User (id, email, password, name, role, createdAt, updatedAt)
    VALUES ('550e8400-e29b-41d4-a716-446655440001', 'alex@example.com', ${hashedPassword}, 'Alex Murphy', 'PATIENT', ${now}, ${now})
  `;
  await prisma.$executeRaw`
    INSERT OR REPLACE INTO PatientProfile (id, userId)
    VALUES ('550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001')
  `;

  // 3. Doctor
  await prisma.$executeRaw`
    INSERT OR REPLACE INTO User (id, email, password, name, role, createdAt, updatedAt)
    VALUES ('550e8400-e29b-41d4-a716-446655440002', 'dr.jenkins@example.com', ${hashedPassword}, 'Dr. Sarah Jenkins', 'DOCTOR', ${now}, ${now})
  `;
  await prisma.$executeRaw`
    INSERT OR REPLACE INTO DoctorProfile (id, userId, specialty, department, shift, availableDays)
    VALUES ('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440002', 'Cardiology', 'Heart Center', 'DAY', 'Mon,Wed,Fri')
  `;

  // 4. Nurses
  await prisma.$executeRaw`
    INSERT OR REPLACE INTO User (id, email, password, name, role, createdAt, updatedAt)
    VALUES ('nurse-1', 'nurse1@example.com', ${hashedPassword}, 'Nurse Emily Wilson', 'NURSE', ${now}, ${now})
  `;
  await prisma.$executeRaw`
    INSERT OR REPLACE INTO NurseProfile (id, userId, department, shift)
    VALUES ('np-1', 'nurse-1', 'Emergency', 'DAY')
  `;

  await prisma.$executeRaw`
    INSERT OR REPLACE INTO User (id, email, password, name, role, createdAt, updatedAt)
    VALUES ('nurse-2', 'nurse2@example.com', ${hashedPassword}, 'Nurse Mark Stevens', 'NURSE', ${now}, ${now})
  `;
  await prisma.$executeRaw`
    INSERT OR REPLACE INTO NurseProfile (id, userId, department, shift)
    VALUES ('np-2', 'nurse-2', 'ICU', 'NIGHT')
  `;
  console.log("Full raw SQL seed finished.");
}

main().finally(() => prisma.$disconnect());
