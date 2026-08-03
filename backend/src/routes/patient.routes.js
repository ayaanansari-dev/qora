const express = require("express");

const router = express.Router();

const patientController = require("../controllers/patient.controller");
const validate = require("../middleware/validate.middleware");
const { updatePatientSchema } = require("../validators/patient.validator");
const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");

// Get Logged-in Patient Profile
router.get(
  "/profile",
  authMiddleware,
  roleMiddleware("patient"),
  patientController.getProfile
);

// Update Patient Profile
router.put(
  "/profile",
  authMiddleware,
  roleMiddleware("patient"),
  validate(updatePatientSchema),
  patientController.updateProfile
);

module.exports = router;