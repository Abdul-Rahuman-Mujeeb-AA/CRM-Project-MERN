const express = require("express");
const router = express.Router();

const {
  addCustomer,
  getAllCustomers,
  updateCustomer,
  deleteCustomer,
} = require("../controllers/customerController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const { validateCustomer } = require("../middleware/validation");

// Get All Customers
router.get("/", authMiddleware, adminMiddleware, getAllCustomers);

// Add Customer
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  validateCustomer,
  addCustomer,
);

// Update Customer
router.put("/:id", authMiddleware, adminMiddleware, updateCustomer);

// Delete Customer
router.delete("/:id", authMiddleware, adminMiddleware, deleteCustomer);

module.exports = router;
