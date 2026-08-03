const { Patient } = require("../models");
const AppError = require("../utils/AppError");
// Get Logged-in Patient Profile
exports.getProfile = async (patientId) => {
  const patient = await Patient.findByPk(patientId, {
    attributes: {
      exclude: ["password"],
    },
  });

  if (!patient) {
    throw new AppError("Patient not found", 404);
  }

  return patient;
};

// Update Patient Profile
exports.updateProfile = async (patientId, body) => {
  const patient = await Patient.findByPk(patientId);

  if (!patient) {
    throw new AppError("Patient not found", 404);
  }

  const { name, phone, gender } = body;

  await patient.update({
    name,
    phone,
    gender,
  });

  return patient;
};