const patientService = require("../services/patient.service");

// Get Logged-in Patient Profile
exports.getProfile = async (req, res, next) => {
  try {
    const patient = await patientService.getProfile(req.user.id);

    return res.status(200).json({
      success: true,
      data: patient,
    });
  } catch (error) {
    next(error);
  }
};

// Update Logged-in Patient Profile
exports.updateProfile = async (req, res, next) => {
  try {
    const patient = await patientService.updateProfile(
      req.user.id,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: patient,
    });
  } catch (error) {
    next(error);
  }
};