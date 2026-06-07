const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Store = require("./Store");

const Rating = sequelize.define("Rating", {
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 5,
    },
  },

  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  storeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = Rating;