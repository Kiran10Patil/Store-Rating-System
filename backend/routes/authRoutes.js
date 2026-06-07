const express = require("express");
const router = express.Router();

const {
  register,
  login,
  updatePassword,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/register", register);
router.post("/login", login);

router.get(
  "/profile",
  authMiddleware,
  (req, res) => {
    res.json({
      message: "Protected Route",
      user: req.user,
    });
  }
);

router.get(
  "/admin",
  authMiddleware,
  roleMiddleware("ADMIN"),
  (req, res) => {
    res.json({
      message: "Welcome Admin",
    });
  }
);

router.get(
  "/user",
  authMiddleware,
  roleMiddleware("USER", "ADMIN"),
  (req, res) => {
    res.json({
      message: "Welcome User",
    });
  }
);
router.put(
  "/update-password",
  authMiddleware,
  updatePassword,
);

module.exports = router;