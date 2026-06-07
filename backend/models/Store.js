const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Rating = require("./Rating");

const Store = sequelize.define("Store", {
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },

  email: {
    type: DataTypes.STRING(191),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },

  address: {
    type: DataTypes.STRING(400),
    allowNull: false,
  },

  ownerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = Store;
Store.hasMany(Rating, {
  foreignKey: "storeId",
});