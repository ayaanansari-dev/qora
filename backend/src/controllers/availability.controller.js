const availabilityService = require("../services/availability.service");

// Create Availability Slot
exports.createSlot = async (req, res, next) => {
  try {
    const slot = await availabilityService.createSlot(
      req.user.id,
      req.body
    );

    return res.status(201).json({
      success: true,
      message: "Availability slot created successfully",
      data: slot,
    });
  } catch (error) {
    next(error);
  }
};

// Get Doctor Availability Slots
exports.getSlots = async (req, res, next) => {
  try {
    const slots = await availabilityService.getSlots(
      req.user.id,
      req.query
    );

    return res.status(200).json({
      success: true,
      data: slots,
    });
  } catch (error) {
    next(error);
  }
};

// Update Availability Slot
exports.updateSlot = async (req, res, next) => {
  try {
    const slot = await availabilityService.updateSlot(
      req.user.id,
      req.params.id,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Availability slot updated successfully",
      data: slot,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Availability Slot
exports.deleteSlot = async (req, res, next) => {
  try {
    await availabilityService.deleteSlot(
      req.user.id,
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: "Availability slot deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};