
const express = require("express");
const router = express.Router();

const {
    createRestaurant,
    getAllRestaurants,
    getRestaurantById
} = require("../controllers/restaurantController");

// Register restaurant
router.post("/", createRestaurant);

// Get all restaurants
router.get("/", getAllRestaurants);

// Get restaurant by ID
router.get("/:id", getRestaurantById);

module.exports = router;
