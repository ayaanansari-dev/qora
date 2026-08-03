const {
  Appointment,
  AvailabilitySlot,
  Doctor,
  Patient,
} = require("../models");

const AppError = require("../utils/AppError");

exports.bookAppointment = async (patientId, body) => {
  const { availabilitySlotId } = body;

  // Find slot
  const slot = await AvailabilitySlot.findByPk(availabilitySlotId);

  if (!slot) {
    throw new AppError("Availability slot not found", 404);
  }

  if (slot.isBooked) {
    throw new AppError(
        "Slot already booked",
        400
    );
  }

  // Check patient already has appointment at same slot
  const exists = await Appointment.findOne({
    where: {
      patientId,
      availabilitySlotId,
    },
  });

  if (exists) {
    throw new AppError("Appointment already exists", 400);
  }
const todayAppointments = await Appointment.count({
  where: {
    patientId,
    status: "BOOKED",
  },
  include: [
    {
      model: AvailabilitySlot,
      where: {
        date: slot.date,
      },
    },
  ],
});

if (todayAppointments >= 2) {
  throw new AppError(
    "You can book only two appointments per day.",
    400
  );
}
  // Create appointment
  const appointment = await Appointment.create({
    doctorId: slot.doctorId,
    patientId,
    availabilitySlotId,
    status: "BOOKED",
  });

  // Update slot
  slot.isBooked = true;
  await slot.save();

  return appointment;
};

exports.cancelAppointment = async (patientId, appointmentId) => {
  const appointment = await Appointment.findOne({
    where: {
      id: appointmentId,
      patientId,
    },
    include: [AvailabilitySlot],
  });

  if (!appointment) {
    throw new AppError("Appointment not found", 404);
  }

  if (appointment.status === "CANCELLED") {
    throw new AppError("Appointment already cancelled", 400);
  }

  appointment.status = "CANCELLED";
  await appointment.save();

  await AvailabilitySlot.update(
    {
      isBooked: false,
    },
    {
      where: {
        id: appointment.availabilitySlotId,
      },
    }
  );

  return appointment;
};

exports.getDoctorAppointments = async (doctorId, query) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;

  const offset = (page - 1) * limit;

  const appointments = await Appointment.findAndCountAll({
    where: {
      doctorId,
    },
    include: [
      {
        model: Patient,
        attributes: ["id", "name", "email", "phone"],
      },
      {
        model: AvailabilitySlot,
        attributes: [
          "date",
          "startTime",
          "endTime",
        ],
      },
    ],
    limit,
    offset,
    order: [["createdAt", "DESC"]],
  });

  return {
    total: appointments.count,
    page,
    totalPages: Math.ceil(
      appointments.count / limit
    ),
    appointments: appointments.rows,
  };
};

exports.getPatientAppointments = async (patientId, query) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;

  const offset = (page - 1) * limit;

  const appointments = await Appointment.findAndCountAll({
    where: {
      patientId,
    },
    include: [
      {
        model: Doctor,
        attributes: [
          "id",
          "name",
          "specialization",
        ],
      },
      {
        model: AvailabilitySlot,
        attributes: [
          "date",
          "startTime",
          "endTime",
        ],
      },
    ],
    limit,
    offset,
    order: [["createdAt", "DESC"]],
  });

  return {
    total: appointments.count,
    page,
    totalPages: Math.ceil(
      appointments.count / limit
    ),
    appointments: appointments.rows,
  };
};