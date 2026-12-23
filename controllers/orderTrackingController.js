
const orderStatusService = require("../services/orderStatusService");

// Get all orders
async function getAllOrders(req, res, next) {
    try {
        const data = await orderStatusService.getAllOrders();

        res.status(200).json({
            success: true,
            message: "Orders fetched successfully",
            data
        });
    } catch (err) {
        next(err);
    }
}

// Get order by ID
async function getOrderById(req, res, next) {
    try {
        const data = await orderStatusService.getOrderById(
            req.params.id
        );

        res.status(200).json({
            success: true,
            message: "Order fetched successfully",
            data
        });
    } catch (err) {
        next(err);
    }
}

// Get orders by customer ID
async function getOrdersByCustomer(req, res, next) {
    try {
        const data = await orderStatusService.getOrdersByCustomer(
            req.params.customerId
        );

        res.status(200).json({
            success: true,
            message: "Customer orders fetched successfully",
            data
        });
    } catch (err) {
        next(err);
    }
}

// Update order status
async function updateOrderStatus(req, res, next) {
    try {
        const { orderStatus } = req.body;

        if (!orderStatus) {
            const err = new Error("Order status is required");
            err.statusCode = 400;
            throw err;
        }

        const data = await orderStatusService.updateOrderStatus(
            req.params.id,
            orderStatus
        );

        res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            data
        });
    } catch (err) {
        next(err);
    }
}

module.exports = {
    getAllOrders,
    getOrderById,
    getOrdersByCustomer,
    updateOrderStatus
};
