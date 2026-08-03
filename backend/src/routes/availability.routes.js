const express = require("express");

const router = express.Router();

const availabilityController = require("../controllers/availability.controller");
const validate = require("../middleware/validate.middleware");
const { createSlotSchema } = require("../validators/availability.validator");
const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");

// Create Availability
router.post(
  "/",
  authMiddleware,
  roleMiddleware("doctor"),
  validate(createSlotSchema),
  availabilityController.createSlot
);

// Doctor Slots
router.get(
  "/",
  authMiddleware,
  roleMiddleware("doctor"),
  availabilityController.getSlots
);

// Update Slot
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("doctor"),
  availabilityController.updateSlot
);

// Delete Slot
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("doctor"),
  availabilityController.deleteSlot
);

module.exports = router;