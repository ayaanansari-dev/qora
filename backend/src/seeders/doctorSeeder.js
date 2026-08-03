const bcrypt = require("bcrypt");
const { faker } = require("@faker-js/faker");
const { Doctor } = require("../models");

const specializations = [
  "Cardiologist",
  "Dentist",
  "Dermatologist",
  "Neurologist",
  "Orthopedic",
  "Pediatrician",
  "Gynecologist",
  "Psychiatrist",
  "ENT",
  "General Physician",
];

async function seedDoctors() {
  const doctors = [];

  const hashedPassword = await bcrypt.hash("password123", 10);

  for (let i = 1; i <= 1000; i++) {
    doctors.push({
      name: faker.person.fullName(),
      email: `doctor${i}@qora.com`,
      password: hashedPassword,
      specialization:
        specializations[Math.floor(Math.random() * specializations.length)],
      phone: `90000${String(i).padStart(5, "0")}`,
      experience: faker.number.int({ min: 1, max: 30 }),
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  await Doctor.bulkCreate(doctors);
  console.log("✅ 1000 Doctors Seeded");
}

module.exports = seedDoctors;