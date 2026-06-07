const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  createStore,
  getAllStores,
  searchStores,
} = require("../controllers/storeController");

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  createStore
);

router.get(
  "/search",
  authMiddleware,
  searchStores
);

router.get(
  "/",
  authMiddleware,
  getAllStores
);

module.exports = router;