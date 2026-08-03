const authService = require("../services/auth.service");

exports.loginDoctor = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const data = await authService.loginDoctor(
      email,
      password
    );

    return res.status(200).json({
      success: true,
      message: "Doctor logged in successfully",
      data,
    });

  } catch (err) {

    next(err);

  }
};
exports.loginPatient = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const data = await authService.loginPatient(
      email,
      password
    );

    return res.status(200).json({
      success: true,
      message: "Patient logged in successfully",
      data,
    });

  } catch (err) {
    next(err);
  }
};