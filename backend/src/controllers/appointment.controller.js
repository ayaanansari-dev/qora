const appointmentService = require("../services/appointment.service");

// Book Appointment
exports.bookAppointment = async (req, res, next) => {
  try {
    const appointment = await appointmentService.bookAppointment(
      req.user.id,
      req.body
    );

    return res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      data: appointment,
    });
  } catch (error) {
    next(error);
  }
};

// Cancel Appointment
exports.cancelAppointment = async (req, res, next) => {
  try {
    const appointment = await appointmentService.cancelAppointment(
      req.user.id,
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: "Appointment cancelled successfully",
      data: appointment,
    });
  } catch (error) {
    next(error);
  }
};

// Doctor Appointments
exports.getDoctorAppointments = async (req, res, next) => {
  try {
    const appointments =
      await appointmentService.getDoctorAppointments(
        req.user.id,
        req.query
      );

    return res.status(200).json({
      success: true,
      data: appointments,
    });
  } catch (error) {
    next(error);
  }
};

// Patient Appointments
exports.getPatientAppointments = async (req, res, next) => {
  try {
    const appointments =
      await appointmentService.getPatientAppointments(
        req.user.id,
        req.query
      );

    return res.status(200).json({
      success: true,
      data: appointments,
    });
  } catch (error) {
    next(error);
  }
};