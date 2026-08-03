const express = require("express");

const router = express.Router();
const validate = require("../middleware/validate.middleware");
const { updateDoctorSchema } = require("../validators/doctor.validator");
const doctorController = require("../controllers/doctor.controller");

const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");

// Doctor Profile
router.get(
  "/profile",
  authMiddleware,
  roleMiddleware("doctor"),
  doctorController.getProfile
);

// Update Profile
router.put(
  "/profile",
  authMiddleware,
  roleMiddleware("doctor"),
  validate(updateDoctorSchema),
  doctorController.updateProfile
);

// Search Doctors (Patient)
router.get(
  "/search",
  authMiddleware,
  roleMiddleware("patient"),
  doctorController.searchDoctors
);

// Doctor Details
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("patient"),
  doctorController.getDoctorById
);

module.exports = router;