
const express = require("express");

const app = express();

app.use(express.json());

// Import routes
const customerRoutes = require("./routes/customerRoutes");
const orderCreationRoutes = require("./routes/orderCreationRoutes");
const orderTrackingRoutes = require("./routes/orderTrackingRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const restaurantRoutes = require("./routes/restaurantRoutes");
const menuRoutes = require("./routes/menuRoutes");

// Register routes
app.use("/api/customers", customerRoutes);
app.use("/api/orders", orderCreationRoutes);
app.use("/api/orders", orderTrackingRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/restaurants", restaurantRoutes);
app.use("/api/menu-items", menuRoutes);

// Default route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Food Ordering API is running",
        data: null
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
        data: null
    });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
