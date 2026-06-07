const Rating = require("../models/Rating");

exports.addRating = async (req, res) => {
  try {
    const { rating, storeId } = req.body;

    const existingRating = await Rating.findOne({
      where: {
        userId: req.user.id,
        storeId,
      },
    });

    if (existingRating) {
      existingRating.rating = rating;
      await existingRating.save();

      return res.status(200).json({
        message: "Rating updated successfully",
        rating: existingRating,
      });
    }

    const newRating = await Rating.create({
      rating,
      storeId,
      userId: req.user.id,
    });

    res.status(201).json({
      message: "Rating added successfully",
      rating: newRating,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }

  
};