const Joi = require("joi");

exports.updateDoctorSchema = Joi.object({
  name: Joi.string().min(3),

  phone: Joi.string().length(10),

  specialization: Joi.string(),

  experience: Joi.number().min(0),
});