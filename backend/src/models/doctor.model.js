const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Doctor = sequelize.define(
  "Doctor",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
        isEmail: true,
    },
},

    password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
        len: [6, 255],
    },
},

    specialization: {
    type: DataTypes.ENUM(
        "Cardiologist",
        "Dentist",
        "Dermatologist",
        "Neurologist",
        "Orthopedic",
        "Pediatrician",
        "Gynecologist",
        "Psychiatrist",
        "ENT",
        "General Physician"
    ),
    allowNull: false,
},

    phone: {
    type: DataTypes.STRING,
    unique: true,
    validate: {
        len: [10, 15],
    },
},

    experience: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
},
  },
  {
  tableName: "doctors",
  timestamps: true,
  indexes: [
    {
      fields: ["name"],
    },
    {
      fields: ["specialization"],
    },
  ],
}
);

module.exports = Doctor;