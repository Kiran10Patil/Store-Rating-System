const Store = require("../models/Store");
const Rating = require("../models/Rating");
const { fn, col } = require("sequelize");

exports.createStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    const existingStore = await Store.findOne({
      where: { email },
    });

    if (existingStore) {
      return res.status(400).json({
        message: "Store already exists",
      });
    }

    const store = await Store.create({
      name,
      email,
      address,
      ownerId,
    });

    res.status(201).json({
      message: "Store created successfully",
      store,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
exports.getAllStores = async (req, res) => {
  try {
    const stores = await Store.findAll();

    res.status(200).json({
      count: stores.length,
      stores,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
exports.searchStores = async (req, res) => {
  try {
    const { name } = req.query;

    const stores = await Store.findAll({
      where: {
        name: {
          [require("sequelize").Op.like]: `%${name}%`,
        },
      },
    });

    res.status(200).json({
      count: stores.length,
      stores,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
exports.getAllStores = async (req, res) => {
  try {
    const stores = await Store.findAll();

    const result = await Promise.all(
      stores.map(async (store) => {
        const ratings = await Rating.findAll({
          where: { storeId: store.id },
        });

        const avgRating =
          ratings.length > 0
            ? (
                ratings.reduce(
                  (sum, r) => sum + r.rating,
                  0
                ) / ratings.length
              ).toFixed(1)
            : 0;

        return {
          ...store.toJSON(),
          averageRating: avgRating,
        };
      })
    );

    res.status(200).json({
      count: result.length,
      stores: result,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};