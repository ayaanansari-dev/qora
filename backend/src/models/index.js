const Doctor = require("./doctor.model");
const Patient = require("./patient.model");
const AvailabilitySlot = require("./availabilitySlot.model");
const Appointment = require("./appointment.model");

Doctor.hasMany(AvailabilitySlot, {
  foreignKey: "doctorId",
  onDelete: "CASCADE",
});

AvailabilitySlot.belongsTo(Doctor, {
  foreignKey: "doctorId",
});

Doctor.hasMany(Appointment, {
  foreignKey: "doctorId",
  onDelete: "CASCADE",
});

Appointment.belongsTo(Doctor, {
  foreignKey: "doctorId",
});

Patient.hasMany(Appointment, {
  foreignKey: "patientId",
  onDelete: "CASCADE",
});

Appointment.belongsTo(Patient, {
  foreignKey: "patientId",
});

AvailabilitySlot.hasOne(Appointment, {
  foreignKey: "availabilitySlotId",
  onDelete: "CASCADE",
});

Appointment.belongsTo(AvailabilitySlot, {
  foreignKey: "availabilitySlotId",
});

module.exports = {
  Doctor,
  Patient,
  AvailabilitySlot,
  Appointment,
};