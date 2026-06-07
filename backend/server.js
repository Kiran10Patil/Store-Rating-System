const User = require("./models/User");
const Store = require("./models/Store");
const Rating = require("./models/Rating");
const app = require("./app");
const sequelize = require("./config/db");
require("dotenv").config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    console.log("Starting server...");

    await sequelize.authenticate();
    console.log("Database connected successfully");

    console.log("Syncing tables...");
    await sequelize.sync();

    console.log("Tables synchronized");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (err) {
    console.error("ERROR DETAILS:");
    console.error(err.name);
    console.error(err.message);
    console.error(err);
  }
}
User.hasMany(Rating, { foreignKey: "userId" });
Rating.belongsTo(User, { foreignKey: "userId" });

Store.hasMany(Rating, { foreignKey: "storeId" });
Rating.belongsTo(Store, { foreignKey: "storeId" });

startServer();