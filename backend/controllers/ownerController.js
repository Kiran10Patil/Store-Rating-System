const Store = require("../models/Store");
const Rating = require("../models/Rating");
const User = require("../models/User");

exports.getOwnerDashboard = async (req, res) => {
  try {
    const store = await Store.findOne({
      where: {
        ownerId: req.user.id,
      },
    });

    if (!store) {
      return res.status(404).json({
        message: "Store not found",
      });
    }

    const ratings = await Rating.findAll({
      where: {
        storeId: store.id,
      },
    });

    const averageRating =
      ratings.length > 0
        ? (
            ratings.reduce(
              (sum, rating) => sum + rating.rating,
              0
            ) / ratings.length
          ).toFixed(1)
        : 0;

    const users = await Promise.all(
      ratings.map(async (rating) => {
        const user = await User.findByPk(
          rating.userId
        );

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          rating: rating.rating,
        };
      })
    );

    res.status(200).json({
      storeName: store.name,
      averageRating,
      totalRatings: ratings.length,
      users,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};