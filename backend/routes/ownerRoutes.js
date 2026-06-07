const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getOwnerDashboard,
} = require("../controllers/ownerController");

router.get("/test", (req, res) => {
  res.json({
    message: "Owner Route Working",
  });
});

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("OWNER"),
  getOwnerDashboard
);

module.exports = router;