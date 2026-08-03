const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const AvailabilitySlot = sequelize.define(
  "AvailabilitySlot",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    doctorId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
        model: "doctors",
        key: "id",
    },
},

    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    startTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },

    endTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },

    isBooked: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false
    },
  },
  {
    tableName: "availability_slots",
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["doctorId", "date", "startTime"],
      },
    ],
  }
);

module.exports = AvailabilitySlot;