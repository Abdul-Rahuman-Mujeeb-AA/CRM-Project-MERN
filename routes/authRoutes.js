const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getProfile,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");
const { validateUser } = require("../middleware/validation");

// Register User
router.post("/register", validateUser, register);

// Login User
router.post("/login", login);

// Get Logged-in User Profile
router.get("/profile", authMiddleware, getProfile);

module.exports = router;
