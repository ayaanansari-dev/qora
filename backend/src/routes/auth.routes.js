const router = require("express").Router();

const validate = require("../middleware/validate.middleware");
const {
  loginSchema,
} = require("../validators/auth.validator");
const authController = require("../controllers/auth.controller");

router.post(
  "/doctor/login",
  validate(loginSchema),
  authController.loginDoctor
);

router.post(
  "/patient/login",
  validate(loginSchema),
  authController.loginPatient
);
module.exports = router;