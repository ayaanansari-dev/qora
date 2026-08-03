const bcrypt = require("bcrypt");
const { faker } = require("@faker-js/faker");
const { Patient } = require("../models");

async function seedPatients() {
  const patients = [];

  const hashedPassword = await bcrypt.hash("password123", 10);

  for (let i = 1; i <= 1000; i++) {
    patients.push({
      name: faker.person.fullName(),
      email: `patient${i}@qora.com`,
      password: hashedPassword,
      phone: `80000${String(i).padStart(5, "0")}`,
      gender: ["Male", "Female", "Other"][Math.floor(Math.random() * 3)],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  await Patient.bulkCreate(patients);
  console.log("✅ 1000 Patients Seeded");
}

module.exports = seedPatients;