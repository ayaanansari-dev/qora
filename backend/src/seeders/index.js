require("dotenv").config();

const sequelize = require("../config/database");
require("../models");

const seedDoctors = require("./doctorSeeder");
const seedPatients = require("./patientSeeder");

(async () => {
  try {
    await sequelize.authenticate();

    await seedDoctors();
    await seedPatients();

    console.log("🎉 Database Seeded Successfully");

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();