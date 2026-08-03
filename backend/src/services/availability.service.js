const { Op } = require("sequelize");
const { AvailabilitySlot } = require("../models");
const AppError = require("../utils/AppError");
// Create Slot
exports.createSlot = async (doctorId, body) => {
  const { date, startTime, endTime } = body;

  if (startTime >= endTime) {
    throw new AppError("Start time must be before end time", 400);
  }

  const exists = await AvailabilitySlot.findOne({
    where: {
      doctorId,
      date,
      startTime,
    },
  });

  if (exists) {
    throw new AppError("Availability slot already exists", 400);
  }

  const slot = await AvailabilitySlot.create({
    doctorId,
    date,
    startTime,
    endTime,
  });

  return slot;
};

// Get Slots
exports.getSlots = async (doctorId, query) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;

  const offset = (page - 1) * limit;

  const slots = await AvailabilitySlot.findAndCountAll({
    where: {
      doctorId,
    },
    order: [
      ["date", "ASC"],
      ["startTime", "ASC"],
    ],
    limit,
    offset,
  });

  return {
    total: slots.count,
    page,
    totalPages: Math.ceil(slots.count / limit),
    slots: slots.rows,
  };
};

// Update Slot
exports.updateSlot = async (
  doctorId,
  slotId,
  body
) => {
  const slot = await AvailabilitySlot.findOne({
    where: {
      id: slotId,
      doctorId,
    },
  });

  if (!slot) {
    throw new AppError("Slot not found", 404);
  }

  if (slot.isBooked) {
    throw new AppError(
      "Booked slot cannot be updated",
      400
    );
  }

  const { date, startTime, endTime } = body;

  if (startTime >= endTime) {
    throw new AppError("Start time must be before end time", 400);
  }

  await slot.update({
    date,
    startTime,
    endTime,
  });

  return slot;
};

// Delete Slot
exports.deleteSlot = async (
  doctorId,
  slotId
) => {
  const slot = await AvailabilitySlot.findOne({
    where: {
      id: slotId,
      doctorId,
    },
  });

  if (!slot) {
    throw new AppError("Slot not found", 404);
  }

  if (slot.isBooked) {
    throw new AppError(
      "Booked slot cannot be deleted",
      400
    );
  }

  await slot.destroy();

  return true;
};