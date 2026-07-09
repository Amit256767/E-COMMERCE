const express = require("express");
const {
  createOrder,
  getMyOrders,
  getAllOrders
} = require("../controllers/orderController");

const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();

router.post("/", auth, createOrder);
router.get("/my", auth, getMyOrders);
router.get("/", auth, admin, getAllOrders);

module.exports = router;
