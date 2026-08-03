const doctorService = require("../services/doctor.service");

// Get Logged-in Doctor Profile
exports.getProfile = async (req, res, next) => {
  try {
    const doctor = await doctorService.getProfile(req.user.id);

    return res.status(200).json({
      success: true,
      data: doctor,
    });
  } catch (error) {
    next(error);
  }
};

// Update Logged-in Doctor Profile
exports.updateProfile = async (req, res, next) => {
  try {
    const doctor = await doctorService.updateProfile(
      req.user.id,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: doctor,
    });
  } catch (error) {
    next(error);
  }
};

// Search Doctors (Patient)
exports.searchDoctors = async (req, res, next) => {
  try {
    const doctors = await doctorService.searchDoctors(req.query);

    return res.status(200).json({
      success: true,
      data: doctors,
    });
  } catch (error) {
    next(error);
  }
};

// Get Doctor Details
exports.getDoctorById = async (req, res, next) => {
  try {
    const doctor = await doctorService.getDoctorById(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      data: doctor,
    });
  } catch (error) {
    next(error);
  }
};