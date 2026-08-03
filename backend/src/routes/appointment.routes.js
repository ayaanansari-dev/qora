const express = require("express");

const router = express.Router();
const validate = require("../middleware/validate.middleware");
const { bookAppointmentSchema } = require("../validators/appointment.validator");
const appointmentController = require("../controllers/appointment.controller");
const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");

// ===============================
// Patient Routes
// ===============================

// Book Appointment
router.post(
  "/",
  authMiddleware,
  roleMiddleware("patient"),
  validate(bookAppointmentSchema),
  appointmentController.bookAppointment
);

// Cancel Appointment
router.patch(
  "/:id/cancel",
  authMiddleware,
  roleMiddleware("patient"),
  appointmentController.cancelAppointment
);

// Patient Appointment List
router.get(
  "/patient",
  authMiddleware,
  roleMiddleware("patient"),
  appointmentController.getPatientAppointments
);

// ===============================
// Doctor Routes
// ===============================

// Doctor Appointment List
router.get(
  "/doctor",
  authMiddleware,
  roleMiddleware("doctor"),
  appointmentController.getDoctorAppointments
);

module.exports = router;