const { Op } = require("sequelize");
const {
  Doctor,
  AvailabilitySlot,
} = require("../models");
const AppError = require("../utils/AppError");
// Get Logged-in Doctor Profile
exports.getProfile = async (doctorId) => {
  const doctor = await Doctor.findByPk(doctorId, {
    attributes: {
      exclude: ["password"],
    },
  });

  if (!doctor) {
    throw new AppError("Doctor not found", 404);
  }

  return doctor;
};

// Update Doctor Profile
exports.updateProfile = async (doctorId, body) => {
  const doctor = await Doctor.findByPk(doctorId);

  if (!doctor) {
    throw new AppError("Doctor not found", 404);
  }

  const {
    name,
    phone,
    specialization,
    experience,
  } = body;

  await doctor.update({
    name,
    phone,
    specialization,
    experience,
  });

  return doctor;
};

// Search Doctors

exports.searchDoctors = async (query) => {
  const {
    name,
    specialization,
    availableDate,
    page = 1,
    limit = 10,
  } = query;

  const pageNumber = Number(page);
  const pageLimit = Number(limit);
  const offset = (pageNumber - 1) * pageLimit;

  const where = {};

  if (name) {
    where.name = {
      [Op.like]: `%${name}%`,
    };
  }

  if (specialization) {
    where.specialization = specialization;
  }

  const include = [];

  const options = {
    where,
    include,
    attributes: {
      exclude: ["password"],
    },
    limit: pageLimit,
    offset,
    distinct: true,
    order: [["name", "ASC"]],
  };

  if (availableDate) {
    include.push({
      model: AvailabilitySlot,
      attributes: [],
      where: {
        date: availableDate,
        isBooked: false,
      },
      required: true,
    });

    options.order = [
      [{ model: AvailabilitySlot }, "date", "ASC"],
      [{ model: AvailabilitySlot }, "startTime", "ASC"],
    ];
  }

  const { count, rows } = await Doctor.findAndCountAll(options);

  return {
    total: count,
    page: pageNumber,
    totalPages: Math.ceil(count / pageLimit),
    doctors: rows,
  };
};

// Doctor Details
exports.getDoctorById = async (doctorId) => {
  const doctor = await Doctor.findByPk(doctorId, {
    attributes: {
      exclude: ["password"],
    },
    include: [
      {
        model: AvailabilitySlot,
        where: {
          isBooked: false,
        },
        required: false,
      },
    ],
  });

  if (!doctor) {
    throw new AppError("Doctor not found", 404);
  }

  return doctor;
};