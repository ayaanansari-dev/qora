const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Patient = sequelize.define(
  "Patient",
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

    phone: {
    type: DataTypes.STRING,
    unique: true,
    validate: {
        len: [10, 15],
    },
},

    gender: {
      type: DataTypes.ENUM("Male", "Female", "Other"),
    },
  },
  {
    tableName: "patients",
    timestamps: true,
  }
);

module.exports = Patient;