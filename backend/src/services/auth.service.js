const bcrypt = require("bcrypt");
const { Doctor, Patient } = require("../models");
const { generateToken } = require("../utils/jwt");
const { Op } = require("sequelize");
const AppError = require("../utils/AppError");
exports.loginDoctor = async (email, password) => {
  const doctor = await Doctor.findOne({
    where: { email },
  });

  if (!doctor) {
    throw new AppError("Invalid email or password", 401);
  }

  const isMatch = await bcrypt.compare(
    password,
    doctor.password
  );

  if (!isMatch) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = generateToken({
    id: doctor.id,
    role: "doctor",
  });

  return {
    token,
    doctor,
  };
};

// Doctor Register
exports.registerDoctor = async (data) => {
  const {
    name,
    email,
    password,
    phone,
    specialization,
    experience,
  } = data;


const exists = await Doctor.findOne({
  where: {
    [Op.or]: [
      { email },
      { phone },
    ],
  },
});

if (exists) {
  throw new AppError("Email or phone already exists");
}

  const hashedPassword = await bcrypt.hash(password, 10);

  const doctor = await Doctor.create({
    name,
    email,
    password: hashedPassword,
    phone,
    specialization,
    experience,
  });

  const token = generateToken({
    id: doctor.id,
    role: "doctor",
  });

  return {
    token,
    doctor,
  };
};

exports.loginPatient = async (email, password) => {
  const patient = await Patient.findOne({
    where: { email },
  });

  if (!patient) {
    throw new AppError("Invalid email or password", 401);
  }

  const isMatch = await bcrypt.compare(
    password,
    patient.password
  );

  if (!isMatch) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = generateToken({
    id: patient.id,
    role: "patient",
  });

  return {
    token,
    patient,
  };
};