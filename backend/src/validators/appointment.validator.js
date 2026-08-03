const Joi = require("joi");

exports.bookAppointmentSchema = Joi.object({
  availabilitySlotId: Joi.number()
    .integer()
    .positive()
    .required(),
});