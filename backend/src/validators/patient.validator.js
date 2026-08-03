const Joi = require("joi");

exports.updatePatientSchema = Joi.object({
  name: Joi.string().min(3),

  phone: Joi.string().length(10),

  gender: Joi.string().valid(
    "Male",
    "Female",
    "Other"
  ),
});