
const express = require("express");
const router = express.Router();

const {
    createMenuItem,
    getMenuItems,
    updateMenuItem
} = require("../controllers/menuController");

// Add menu item
router.post("/", createMenuItem);

// Get menu items
router.get("/", getMenuItems);

// Update menu item
router.put("/:id", updateMenuItem);

module.exports = router;
