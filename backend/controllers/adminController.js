const User = require("../models/User");
const Store = require("../models/Store");
const Rating = require("../models/Rating");

exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.status(200).json({
      totalUsers,
      totalStores,
      totalRatings,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
exports.getAllUsers = async (req, res) => {
  try {
    const { name, email, role, sort = "ASC" } = req.query;

    const where = {};

    if (name) {
      where.name = {
        [require("sequelize").Op.like]: `%${name}%`,
      };
    }

    if (email) {
      where.email = {
        [require("sequelize").Op.like]: `%${email}%`,
      };
    }

    if (role) {
      where.role = role;
    }

    const users = await User.findAll({
      where,
      order: [["name", sort]],
      attributes: {
        exclude: ["password"],
      },
    });

    res.status(200).json({
      count: users.length,
      users,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};