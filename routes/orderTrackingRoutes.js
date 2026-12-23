
const express = require("express");
const router = express.Router();

const ctrl = require("../controllers/orderTrackingController");

// Get all orders
router.get("/", ctrl.getAllOrders);

// Get orders by customer ID
router.get("/customer/:customerId", ctrl.getOrdersByCustomer);

// Get order by ID
router.get("/:id", ctrl.getOrderById);

// Update order status
router.patch("/:id/status", ctrl.updateOrderStatus);

module.exports = router;
